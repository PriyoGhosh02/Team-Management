import mongoose, { Document, Schema } from 'mongoose';

export interface ITaskChecklistItem {
  _id: mongoose.Types.ObjectId;
  text: string;
  completed: boolean;
  completedAt: Date | null;
  completedBy: mongoose.Types.ObjectId | null;
  order: number;
}

export interface ITaskChecklist extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  taskId: mongoose.Types.ObjectId;
  title: string;
  items: ITaskChecklistItem[];
  createdAt: Date;
  updatedAt: Date;
}

const checklistItemSchema = new Schema<ITaskChecklistItem>(
  {
    text: { type: String, required: true, trim: true, maxlength: 240 },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
    completedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const taskChecklistSchema = new Schema<ITaskChecklist>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
    title: { type: String, required: true, trim: true, maxlength: 100, default: 'Checklist' },
    items: { type: [checklistItemSchema], default: [] },
  },
  { timestamps: true }
);

taskChecklistSchema.index({ taskId: 1 });
taskChecklistSchema.index({ organizationId: 1, projectId: 1 });

export const TaskChecklistModel = mongoose.model<ITaskChecklist>(
  'TaskChecklist',
  taskChecklistSchema
);
