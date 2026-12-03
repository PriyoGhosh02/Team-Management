import mongoose, { Document, Schema } from 'mongoose';

export interface IAttachment extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  taskId: mongoose.Types.ObjectId | null;
  commentId: mongoose.Types.ObjectId | null;
  uploadedBy: mongoose.Types.ObjectId;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageProvider: 'local' | 's3' | 'cloudinary' | 'firebase';
  storageKey: string;
  url: string | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const attachmentSchema = new Schema<IAttachment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    taskId: { type: Schema.Types.ObjectId, ref: 'Task', default: null },
    commentId: { type: Schema.Types.ObjectId, ref: 'TaskComment', default: null },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    originalName: { type: String, required: true, trim: true, maxlength: 255 },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true, min: 1 },
    storageProvider: { type: String, enum: ['local', 's3', 'cloudinary', 'firebase'], required: true },
    storageKey: { type: String, required: true },
    url: { type: String, default: null },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

attachmentSchema.index({ organizationId: 1, projectId: 1, createdAt: -1 });
attachmentSchema.index({ taskId: 1 });

export const AttachmentModel = mongoose.model<IAttachment>('Attachment', attachmentSchema);
