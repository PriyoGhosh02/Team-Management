'use client';

import React, { useMemo, useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Calendar,
  CheckSquare,
  MessageSquare,
  Paperclip,
  Plus,
} from 'lucide-react';
import { toast } from 'sonner';
import { TaskDto, TaskStatusDefinition } from '@strata/shared';
import { api } from '@/lib/api';
import { PRIORITY_CONFIG, cn, formatDueDate } from '@/lib/utils';
import { UserAvatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

function KanbanTaskCard({
  task,
  onSelect,
  isOverlay = false,
  canDrag = true,
}: {
  task: TaskDto;
  onSelect?: (taskId: string) => void;
  isOverlay?: boolean;
  canDrag?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: task.id,
      data: { type: 'task', task },
      disabled: !canDrag || isOverlay,
    });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priority = PRIORITY_CONFIG[task.priority];
  const due = formatDueDate(task.dueDate);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(canDrag ? attributes : {})}
      {...(canDrag ? listeners : {})}
      onClick={() => onSelect?.(task.id)}
      className={cn(
        'group cursor-pointer rounded-xl border border-border bg-card p-3.5 shadow-subtle transition-all hover:border-primary/40 hover:shadow-md',
        isDragging && 'opacity-40',
        isOverlay && 'rotate-1 shadow-elevated ring-2 ring-primary/40'
      )}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-muted-foreground">
          {task.identifier}
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium',
            priority.badgeClass
          )}
        >
          <span className={cn('h-1.5 w-1.5 rounded-full', priority.dotClass)} />
          {priority.label}
        </span>
      </div>

      <p className="text-xs font-medium leading-snug text-foreground line-clamp-2">
        {task.title}
      </p>

      {task.labels.length > 0 ? (
        <div className="mt-2.5 flex flex-wrap gap-1">
          {task.labels.slice(0, 3).map((lbl) => (
            <Badge
              key={lbl.id}
              variant="outline"
              className="px-1.5 py-0 text-[10px]"
              style={{ borderColor: `${lbl.color}55`, color: lbl.color }}
            >
              {lbl.name}
            </Badge>
          ))}
        </div>
      ) : null}

      <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-border/60 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2.5">
          {task.dueDate ? (
            <span
              className={cn(
                'inline-flex items-center gap-1',
                due.isOverdue ? 'text-destructive font-medium' : due.isUrgent ? 'text-amber-600 dark:text-amber-400' : ''
              )}
            >
              <Calendar className="h-3 w-3" />
              {due.label}
            </span>
          ) : null}
          {task.checklistTotal > 0 ? (
            <span className="inline-flex items-center gap-0.5">
              <CheckSquare className="h-3 w-3" />
              {task.checklistCompleted}/{task.checklistTotal}
            </span>
          ) : null}
          {task.commentCount > 0 ? (
            <span className="inline-flex items-center gap-0.5">
              <MessageSquare className="h-3 w-3" />
              {task.commentCount}
            </span>
          ) : null}
          {task.attachmentCount > 0 ? (
            <span className="inline-flex items-center gap-0.5">
              <Paperclip className="h-3 w-3" />
              {task.attachmentCount}
            </span>
          ) : null}
        </div>

        {task.assignee ? (
          <UserAvatar
            name={task.assignee.name}
            src={task.assignee.avatarUrl}
            size="xs"
          />
        ) : null}
      </div>
    </div>
  );
}

function KanbanColumn({
  status,
  tasks,
  onSelectTask,
  onAddTask,
  canEdit,
}: {
  status: TaskStatusDefinition;
  tasks: TaskDto[];
  onSelectTask: (taskId: string) => void;
  onAddTask?: (statusKey: string) => void;
  canEdit: boolean;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column:${status.key}`,
    data: { type: 'column', statusKey: status.key },
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex w-72 shrink-0 flex-col rounded-xl border border-border bg-muted/40 p-2.5 transition-colors',
        isOver && 'border-primary/60 bg-primary/[0.04]'
      )}
    >
      <div className="mb-2.5 flex items-center justify-between px-1.5 py-1">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: status.color }}
          />
          <h3 className="text-xs font-semibold text-foreground">{status.label}</h3>
          <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground border border-border">
            {tasks.length}
          </span>
        </div>
        {canEdit && onAddTask ? (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onAddTask(status.key)}
            title={`Add task to ${status.label}`}
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        ) : null}
      </div>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 space-y-2.5 min-h-[120px]">
          {tasks.map((task) => (
            <KanbanTaskCard
              key={task.id}
              task={task}
              onSelect={onSelectTask}
              canDrag={canEdit}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export function KanbanBoard({
  statuses,
  tasks,
  onTasksChange,
  onSelectTask,
  onAddTask,
  canEdit = true,
  onReorderPersisted,
}: {
  statuses: TaskStatusDefinition[];
  tasks: TaskDto[];
  onTasksChange: (nextTasks: TaskDto[]) => void;
  onSelectTask: (taskId: string) => void;
  onAddTask?: (statusKey: string) => void;
  canEdit?: boolean;
  onReorderPersisted?: () => void;
}) {
  const [activeTask, setActiveTask] = useState<TaskDto | null>(null);
  const [snapshotTasks, setSnapshotTasks] = useState<TaskDto[] | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const orderedStatuses = useMemo(
    () => statuses.slice().sort((a, b) => a.order - b.order),
    [statuses]
  );

  const tasksByColumn = useMemo(() => {
    const map = new Map<string, TaskDto[]>();
    for (const s of orderedStatuses) map.set(s.key, []);
    for (const t of tasks) {
      const list = map.get(t.status);
      if (list) list.push(t);
      else if (orderedStatuses[0]) map.get(orderedStatuses[0].key)!.push(t);
    }
    for (const [, list] of map) {
      list.sort((a, b) => a.order - b.order);
    }
    return map;
  }, [tasks, orderedStatuses]);

  const handleDragStart = (event: DragStartEvent) => {
    const found = tasks.find((t) => t.id === event.active.id);
    if (found) {
      setActiveTask(found);
      setSnapshotTasks(tasks);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeItem = tasks.find((t) => t.id === activeId);
    if (!activeItem) return;

    let targetStatus = activeItem.status;
    if (overId.startsWith('column:')) {
      targetStatus = overId.replace('column:', '');
    } else {
      const overTask = tasks.find((t) => t.id === overId);
      if (overTask) targetStatus = overTask.status;
    }

    if (targetStatus !== activeItem.status) {
      const next = tasks.map((t) =>
        t.id === activeId ? { ...t, status: targetStatus } : t
      );
      onTasksChange(next);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) {
      if (snapshotTasks) onTasksChange(snapshotTasks);
      setSnapshotTasks(null);
      return;
    }

    const activeId = String(active.id);
    const overId = String(over.id);

    const movedTask = tasks.find((t) => t.id === activeId);
    if (!movedTask) return;

    let targetStatus = movedTask.status;
    if (overId.startsWith('column:')) {
      targetStatus = overId.replace('column:', '');
    } else {
      const overTask = tasks.find((t) => t.id === overId);
      if (overTask) targetStatus = overTask.status;
    }

    const columnItems = tasks
      .filter((t) => t.status === targetStatus)
      .sort((a, b) => a.order - b.order);

    const oldIndex = columnItems.findIndex((t) => t.id === activeId);
    let targetIndex = columnItems.length - 1;
    if (!overId.startsWith('column:')) {
      const overIdx = columnItems.findIndex((t) => t.id === overId);
      if (overIdx !== -1) targetIndex = overIdx;
    }

    let reorderedColumn = columnItems;
    if (oldIndex !== -1 && oldIndex !== targetIndex) {
      reorderedColumn = arrayMove(columnItems, oldIndex, targetIndex);
    }

    const orderMap = new Map(reorderedColumn.map((t, idx) => [t.id, (idx + 1) * 1000]));
    const optimistic = tasks.map((t) =>
      t.id === activeId
        ? { ...t, status: targetStatus, order: orderMap.get(t.id) ?? t.order }
        : orderMap.has(t.id)
          ? { ...t, order: orderMap.get(t.id)! }
          : t
    );
    onTasksChange(optimistic);

    try {
      await api.patch(`/api/tasks/${activeId}/reorder`, {
        status: targetStatus,
        targetIndex: Math.max(0, targetIndex),
      });
      setSnapshotTasks(null);
      onReorderPersisted?.();
    } catch (err) {
      if (snapshotTasks) onTasksChange(snapshotTasks);
      setSnapshotTasks(null);
      toast.error(err instanceof Error ? err.message : 'Failed to move task; rolled back');
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {orderedStatuses.map((status) => (
          <KanbanColumn
            key={status.key}
            status={status}
            tasks={tasksByColumn.get(status.key) ?? []}
            onSelectTask={onSelectTask}
            onAddTask={onAddTask}
            canEdit={canEdit}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? <KanbanTaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
