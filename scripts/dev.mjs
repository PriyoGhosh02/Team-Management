import { spawn } from 'node:child_process';

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

function runProcess(name, args) {
  const proc = spawn(npmCmd, args, {
    stdio: 'inherit',
    shell: isWindows,
  });
  proc.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });
  return proc;
}

const useMemory = process.argv.includes('--memory');
const useDataConnect = process.argv.includes('--dataconnect');
const apiScript = useDataConnect ? 'dev:dataconnect' : useMemory ? 'dev:memory' : 'dev';

const apiProc = runProcess('api', ['run', apiScript, '--workspace=@strata/api']);
const webProc = runProcess('web', ['run', 'dev', '--workspace=@strata/web']);

function shutdown() {
  apiProc.kill('SIGINT');
  webProc.kill('SIGINT');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
