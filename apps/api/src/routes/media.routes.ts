import { Router } from 'express';
import { getStore, isValidEntityId } from '../repositories';
import { getProviderInstance, storageService } from '../services/storage/storage.service';
import { NotFoundError } from '../utils/errors';

const router = Router();

router.get('/avatars/:userId', async (req, res, next) => {
  try {
    const userId = String(req.params.userId);
    if (!isValidEntityId(userId)) {
      throw new NotFoundError('Avatar not found');
    }
    const user = await getStore().users.findById(userId, true);
    if (!user || !user.avatarStorageKey) {
      throw new NotFoundError('Avatar not found');
    }
    const provider = getProviderInstance(storageService.providerName);
    if (provider.getLocalStreamBuffer) {
      const buf = await provider.getLocalStreamBuffer(user.avatarStorageKey);
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      res.send(buf);
      return;
    }
    if (provider.getSignedUrl) {
      const url = await provider.getSignedUrl(user.avatarStorageKey, 'avatar.png', true);
      if (url) return res.redirect(url);
    }
    throw new NotFoundError('Avatar not found');
  } catch (err) {
    next(err);
  }
});

router.get('/logos/:organizationId', async (req, res, next) => {
  try {
    const orgId = String(req.params.organizationId);
    if (!isValidEntityId(orgId)) {
      throw new NotFoundError('Logo not found');
    }
    const org = await getStore().organizations.findById(orgId, true);
    if (!org || !org.logoStorageKey) {
      throw new NotFoundError('Logo not found');
    }
    const provider = getProviderInstance(storageService.providerName);
    if (provider.getLocalStreamBuffer) {
      const buf = await provider.getLocalStreamBuffer(org.logoStorageKey);
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      res.send(buf);
      return;
    }
    if (provider.getSignedUrl) {
      const url = await provider.getSignedUrl(org.logoStorageKey, 'logo.png', true);
      if (url) return res.redirect(url);
    }
    throw new NotFoundError('Logo not found');
  } catch (err) {
    next(err);
  }
});

export default router;
