import Note from '../models/Note.js';

// Create
export const createNote = async (req, res, next) => {
  try {
    const note = new Note(req.body);
    await note.save();
    res.status(201).json(note);
  } catch (err) { next(err); }
};

// Read list with query: search, tags, pinned, archived, sort
export const getNotes = async (req, res, next) => {
  try {
    const { q, tags, pinned, archived, sort='updatedAt', order='desc', page=1, limit=50 } = req.query;
    const filter = {};
    if (q) filter.$text = { $search: q };
    if (tags) filter.tags = { $all: tags.split(',') };
    if (pinned !== undefined) filter.pinned = pinned === 'true';
    if (archived !== undefined) filter.archived = archived === 'true';

    const skip = (page-1)*limit;
    const notes = await Note.find(filter)
      .sort({ [sort]: order === 'desc' ? -1 : 1 })
      .skip(skip).limit(parseInt(limit));
    res.json(notes);
  } catch (err){ next(err); }
};

// Read single
export const getNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({message: 'Not found'});
    res.json(note);
  } catch (err){ next(err); }
};

// Update
export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!note) return res.status(404).json({message: 'Not found'});
    res.json(note);
  } catch (err){ next(err); }
};

// Delete
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({message: 'Not found'});
    res.json({message: 'Deleted'});
  } catch (err){ next(err); }
};
