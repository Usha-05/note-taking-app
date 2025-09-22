import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema({
  title: { type: String, default: 'Untitled' },
  content: { type: String, default: '' },
  tags: { type: [String], default: [] },
  pinned: { type: Boolean, default: false },
  archived: { type: Boolean, default: false },
  createdBy: { type: String, default: 'anon' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

NoteSchema.index({ title: 'text', content: 'text', tags: 'text' });

NoteSchema.pre('save', function(next){
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Note', NoteSchema);
