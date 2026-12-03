import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { getStore, isValidEntityId } from '../repositories';
import { UserRecord } from '../repositories/types';
import { NotFoundError } from '../utils/errors';
import { toNotificationDto } from '../utils/serializers';

const router = Router();
router.use(requireAuth);

router.get('/', requireOrgMember(), async (req, res, next) => {
  try {
    const orgId = req.orgContext!.organizationId;
    const userId = req.auth!.userId;
    const unreadOnly = req.query.unreadOnly === 'true';

    const store = getStore();
    const [rawItems, unreadCount] = await Promise.all([
      store.notifications.findByRecipientInOrg(orgId, userId, unreadOnly),
      store.notifications.countUnread(orgId, userId),
    ]);

    const items = rawItems
      .slice()
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 50);

    const actorIds = Array.from(
      new Set(items.map((n) => n.actorId).filter((v): v is string => Boolean(v)))
    );
    const actors = actorIds.length ? await store.users.findByIds(actorIds) : [];
    const actorMap = new Map<string, UserRecord>(actors.map((u) => [u.id, u]));

    res.json({
      success: true,
      data: {
        notifications: items.map((n) =>
          toNotificationDto(n, n.actorId ? actorMap.get(n.actorId) ?? null : null)
        ),
        unreadCount,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.patch('/read-all', requireOrgMember(), async (req, res, next) => {
  try {
    await getStore().notifications.markAllRead(req.orgContext!.organizationId, req.auth!.userId);
    res.json({ success: true, data: { markedAllRead: true } });
  } catch (err) {
    next(err);
  }
});

router.patch('/:notificationId/read', requireOrgMember(), async (req, res, next) => {
  try {
    const id = String(req.params.notificationId);
    if (!isValidEntityId(id)) throw new NotFoundError('Notification not found');

    const updated = await getStore().notifications.markRead(
      id,
      req.auth!.userId,
      req.orgContext!.organizationId
    );
    if (!updated) throw new NotFoundError('Notification not found');
    res.json({ success: true, data: toNotificationDto(updated) });
  } catch (err) {
    next(err);
  }
});

router.delete('/:notificationId', requireOrgMember(), async (req, res, next) => {
  try {
    const id = String(req.params.notificationId);
    if (!isValidEntityId(id)) throw new NotFoundError('Notification not found');

    const deleted = await getStore().notifications.deleteById(
      id,
      req.auth!.userId,
      req.orgContext!.organizationId
    );
    if (!deleted) throw new NotFoundError('Notification not found');
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
});

export default router;
