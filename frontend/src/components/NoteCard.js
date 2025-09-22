import React from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

export default function NoteCard({ note, onRefresh }){
  const togglePin = async () => {
    await api.put(`/notes/${note._id}`, { pinned: !note.pinned });
    onRefresh();
  };
  const toggleArchive = async () => {
    await api.put(`/notes/${note._id}`, { archived: !note.archived });
    onRefresh();
  };
  const handleDelete = async () => {
    if (!window.confirm('Delete?')) return;
    await api.delete(`/notes/${note._id}`);
    onRefresh();
  };

  return (
    <div className={`note-card ${note.pinned ? 'pinned' : ''}`}>
      <div className="note-head">
        <h3>{note.title}</h3>
        <div className="actions">
          <button onClick={togglePin}>{note.pinned ? 'Unpin' : 'Pin'}</button>
          <button onClick={toggleArchive}>{note.archived ? 'Unarchive' : 'Archive'}</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>
      <div className="note-body" dangerouslySetInnerHTML={{__html: note.content || ''}} />
      <div className="note-footer">{note.tags?.map(t=> <span className="tag" key={t}>#{t}</span>)}</div>
      <Link to={`/edit/${note._id}`} className="edit-link">Edit</Link>
    </div>
  );
}
