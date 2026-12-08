import mongoose from 'mongoose';

export * from './Topic.js';

const { Schema } = mongoose;

const CategorySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]+$/ },
    icon: { type: String, default: 'scale' },
    order: { type: Number, default: 100 },
    i18n: {
      en: { name: { type: String, default: '' }, description: { type: String, default: '' } },
      roman: { name: { type: String, default: '' }, description: { type: String, default: '' } },
      ur: { name: { type: String, default: '' }, description: { type: String, default: '' } },
    },
  },
  { timestamps: true },
);
export const Category = mongoose.model('Category', CategorySchema);

const AdminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, trim: true, default: 'Admin' },
    passwordHash: { type: String, required: true },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true },
);
export const Admin = mongoose.model('Admin', AdminSchema);

// Illustrations are stored in MongoDB so uploads survive redeploys on hosts with ephemeral disks.
const MediaSchema = new Schema(
  {
    filename: { type: String, trim: true },
    contentType: { type: String, required: true },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true, select: false },
    alt: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
);
export const Media = mongoose.model('Media', MediaSchema);
