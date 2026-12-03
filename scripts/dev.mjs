import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';

const isWindows = process.platform === 'win32';
const rootDir = process.cwd();

function loadRootEnvDefaults() {
  const result = {};
  for (const relPath of ['.env', 'apps/api/.env']) {
    const full = path.join(rootDir, relPath);
    if (!fs.existsSync(full)) continue;
    const raw = fs.readFileSync(full, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!(key in result)) {
        result[key] = val;
      }
    }
  }
  return result;
}

function checkPortOpen(host, port, timeoutMs = 450) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const done = (open) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(open);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
    socket.connect(port, host);
  });
}

function checkPortInUse(port) {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.unref();
    srv.once('error', (err) => {
      resolve(err && err.code === 'EADDRINUSE');
    });
    srv.listen(port, () => {
      srv.close(() => resolve(false));
    });
  });
}

function parseHostPort(rawHostPort, defaultHost, defaultPort) {
  if (!rawHostPort) return { host: defaultHost, port: defaultPort };
  const idx = rawHostPort.lastIndexOf(':');
  if (idx === -1) return { host: rawHostPort, port: defaultPort };
  return {
    host: rawHostPort.slice(0, idx) || defaultHost,
    port: Number(rawHostPort.slice(idx + 1)) || defaultPort,
  };
}

function parseMongoTarget(uri) {
  try {
    if (!uri || uri.startsWith('mongodb+srv://')) return null;
    const cleaned = uri.replace(/^mongodb:\/\//, '');
    const authority = cleaned.split('/')[0].split(',')[0];
    const hostPart = authority.includes('@') ? authority.split('@').pop() : authority;
    return parseHostPort(hostPart, '127.0.0.1', 27017);
  } catch {
    return { host: '127.0.0.1', port: 27017 };
  }
}

function spawnNpm(name, args) {
  const command = isWindows ? 'cmd.exe' : 'npm';
  const finalArgs = isWindows ? ['/d', '/s', '/c', 'npm', ...args] : args;
  const proc = spawn(command, finalArgs, {
    stdio: 'inherit',
    cwd: rootDir,
  });
  proc.on('exit', (code) => {
    if (code && code !== 0 && !shuttingDown) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });
  return proc;
}

function spawnNpx(name, args) {
  const command = isWindows ? 'cmd.exe' : 'npx';
  const finalArgs = isWindows ? ['/d', '/s', '/c', 'npx', ...args] : args;
  const proc = spawn(command, finalArgs, {
    stdio: 'inherit',
    cwd: rootDir,
  });
  proc.on('exit', (code) => {
    if (code && code !== 0 && !shuttingDown) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });
  return proc;
}

function killTree(proc) {
  if (!proc || !proc.pid) return;
  try {
    if (isWindows) {
      spawn('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      proc.kill('SIGINT');
    }
  } catch {
    // Ignore already exited child
  }
}

async function waitForPort(host, port, maxWaitMs = 60000) {
  const deadline = Date.now() + maxWaitMs;
  while (Date.now() < deadline && !shuttingDown) {
    if (await checkPortOpen(host, port, 500)) {
      return true;
    }
    await new Promise((r) => setTimeout(r, 700));
  }
  return false;
}

let shuttingDown = false;
const childProcs = [];

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const proc of childProcs) {
    killTree(proc);
  }
  setTimeout(() => process.exit(0), 250);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

async function main() {
  const fileEnv = loadRootEnvDefaults();
  const apiPort = Number(process.env.PORT || fileEnv.PORT || 4000);
  const webPort = 3000;

  const [apiBusy, webBusy] = await Promise.all([
    checkPortInUse(apiPort),
    checkPortInUse(webPort),
  ]);

  if (apiBusy || webBusy) {
    const busyList = [];
    if (apiBusy) busyList.push(`port ${apiPort} (API)`);
    if (webBusy) busyList.push(`port ${webPort} (Next.js)`);
    console.error(
      `\n[WorkSphere dev] Cannot start because ${busyList.join(' and ')} already in use.\n` +
        `Another WorkSphere dev server is already running. Visit http://localhost:${webPort} or stop the existing process first.\n`
    );
    process.exit(1);
  }

  const useMemoryFlag = process.argv.includes('--memory');
  const useDataConnectFlag = process.argv.includes('--dataconnect');
  const configuredProvider = process.env.DB_PROVIDER || fileEnv.DB_PROVIDER || '';
  const useInMemoryEnv = (process.env.USE_IN_MEMORY_DB || fileEnv.USE_IN_MEMORY_DB) === 'true';

  const emulatorTarget = parseHostPort(
    process.env.FIREBASE_DATA_CONNECT_EMULATOR_HOST || fileEnv.FIREBASE_DATA_CONNECT_EMULATOR_HOST,
    '127.0.0.1',
    9399
  );
  const emulatorAlreadyRunning = await checkPortOpen(emulatorTarget.host, emulatorTarget.port);

  let apiScript = 'dev';

  if (useMemoryFlag) {
    apiScript = 'dev:memory';
    console.log('[WorkSphere dev] Mode: In-Memory MongoDB (ephemeral demo seed)');
  } else if (useDataConnectFlag || configuredProvider === 'dataconnect' || (!configuredProvider && !useInMemoryEnv && emulatorAlreadyRunning)) {
    apiScript = 'dev:dataconnect';
    const useEmulator =
      useDataConnectFlag ||
      (process.env.FIREBASE_USE_EMULATOR || fileEnv.FIREBASE_USE_EMULATOR || 'true') !== 'false';

    if (useEmulator && !emulatorAlreadyRunning) {
      console.log('[WorkSphere dev] Starting Firebase SQL Connect emulator on 127.0.0.1:9399...');
      const emuProc = spawnNpx('dataconnect-emulator', [
        '-y',
        'firebase-tools@latest',
        'emulators:start',
        '--only',
        'dataconnect',
      ]);
      childProcs.push(emuProc);

      const ready = await waitForPort(emulatorTarget.host, emulatorTarget.port, 60000);
      if (!ready) {
        console.error('[WorkSphere dev] Firebase SQL Connect emulator did not become ready in time.');
        shutdown();
        process.exit(1);
      }
      console.log('[WorkSphere dev] Firebase SQL Connect emulator is ready.');
    } else {
      console.log('[WorkSphere dev] Mode: Firebase SQL Connect');
    }
  } else if (useInMemoryEnv) {
    apiScript = 'dev:memory';
    console.log('[WorkSphere dev] Mode: In-Memory MongoDB');
  } else {
    const mongoUri = process.env.MONGODB_URI || fileEnv.MONGODB_URI || 'mongodb://localhost:27017/strata_saas';
    const mongoTarget = parseMongoTarget(mongoUri);
    const mongoReachable = mongoTarget
      ? await checkPortOpen(mongoTarget.host, mongoTarget.port)
      : true;

    if (mongoReachable) {
      apiScript = 'dev';
      console.log('[WorkSphere dev] Mode: MongoDB');
    } else {
      apiScript = 'dev:memory';
      console.log(
        `[WorkSphere dev] No local MongoDB at ${mongoTarget.host}:${mongoTarget.port} — using built-in in-memory MongoDB with demo workspace.\n` +
          '[WorkSphere dev] Tip: run "npm run dev:dataconnect" to use Firebase SQL Connect.'
      );
    }
  }

  const apiProc = spawnNpm('api', ['run', apiScript, '--workspace=@strata/api']);
  const webProc = spawnNpm('web', ['run', 'dev', '--workspace=@strata/web']);
  childProcs.push(apiProc, webProc);
}

main().catch((err) => {
  console.error('[WorkSphere dev] Startup failed:', err);
  shutdown();
  process.exit(1);
});
