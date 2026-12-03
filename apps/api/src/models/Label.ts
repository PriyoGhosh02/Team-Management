import mongoose, { Document, Schema } from 'mongoose';

export interface ILabel extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId | null;
  name: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

const labelSchema = new Schema<ILabel>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', default: null },
    name: { type: String, required: true, trim: true, maxlength: 32 },
    color: { type: String, required: true, default: '#6366f1' },
  },
  { timestamps: true }
);

labelSchema.index({ organizationId: 1, projectId: 1, name: 1 }, { unique: true });

export const LabelModel = mongoose.model<ILabel>('Label', labelSchema);
