import mongoose from 'mongoose';

export const LANGS = ['en', 'roman', 'ur'];
export const SECTIONS = ['rights', 'laws', 'police', 'crimes'];
export const PROVINCES = ['punjab', 'sindh', 'kp', 'balochistan', 'ict'];
export const STATUSES = ['verified', 'needs_verification', 'draft'];

const { Schema } = mongoose;

// One language block. Lists are arrays of short sentences.
const LangBlockSchema = new Schema(
  {
    title: { type: String, trim: true, default: '' },
    summary: { type: String, trim: true, default: '' },
    meaning: { type: String, trim: true, default: '' }, // What does this law/right mean?
    why: { type: String, trim: true, default: '' }, // Why does it exist?
    example: { type: String, trim: true, default: '' }, // Everyday example
    allowed: { type: [String], default: [] }, // What is allowed / legal
    notAllowed: { type: [String], default: [] }, // What is not allowed / behaviour that may violate it
    consequences: { type: String, trim: true, default: '' }, // Possible legal consequences / punishment
    exceptions: { type: [String], default: [] }, // Important exceptions and conditions
    canDo: { type: [String], default: [] }, // What you can do
    avoid: { type: [String], default: [] }, // What you should avoid
    steps: { type: [String], default: [] }, // Step-by-step guide
    factsNeeded: { type: [String], default: [] }, // Facts the situation checker should ask about
  },
  { _id: false },
);

const ReferenceSchema = new Schema(
  {
    act: { type: String, required: true, trim: true },
    section: { type: String, trim: true, default: '' },
    jurisdiction: { type: String, enum: ['federal', ...PROVINCES], required: true },
    url: { type: String, required: true, trim: true },
    note: { type: String, trim: true, default: '' },
  },
  { _id: false },
);

const ProvincialNoteSchema = new Schema(
  {
    province: { type: String, enum: PROVINCES, required: true },
    act: { type: String, trim: true, default: '' },
    text: {
      en: { type: String, default: '' },
      roman: { type: String, default: '' },
      ur: { type: String, default: '' },
    },
  },
  { _id: false },
);

const TopicSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]+$/ },
    sections: { type: [String], enum: SECTIONS, default: [] },
    category: { type: String, trim: true, default: '' }, // Category slug (law categories)
    icon: { type: String, default: 'scale' },
    image: { type: String, default: '' }, // Media id or path
    jurisdiction: {
      level: { type: String, enum: ['federal', 'provincial', 'mixed'], default: 'federal' },
      provinces: { type: [String], enum: PROVINCES, default: [] },
    },
    i18n: {
      en: { type: LangBlockSchema, default: () => ({}) },
      roman: { type: LangBlockSchema, default: () => ({}) },
      ur: { type: LangBlockSchema, default: () => ({}) },
    },
    references: { type: [ReferenceSchema], default: [] },
    provincialNotes: { type: [ProvincialNoteSchema], default: [] },
    keywords: { type: [String], default: [] }, // Multilingual search keywords
    related: { type: [String], default: [] },
    status: { type: String, enum: STATUSES, default: 'draft', index: true },
    published: { type: Boolean, default: false, index: true },
    lastVerified: { type: Date, default: null },
    verifiedBy: { type: String, trim: true, default: '' },
    reviewNotes: { type: String, trim: true, default: '' },
    order: { type: Number, default: 100 },
  },
  { timestamps: true },
);

TopicSchema.index({ sections: 1, published: 1 });
TopicSchema.index({ category: 1, published: 1 });

export const Topic = mongoose.model('Topic', TopicSchema);
