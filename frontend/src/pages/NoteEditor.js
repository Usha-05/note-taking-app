import React, {useState, useEffect, useRef} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import api from '../api/api';
import 'react-quill/dist/quill.snow.css';

export default function NoteEditor(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [pinned, setPinned] = useState(false);
  const [archived, setArchived] = useState(false);
  const autosaveTimerRef = useRef(null);

  // load
  useEffect(()=> {
    if (!id) return;
    api.get(`/notes/${id}`).then(r=>{
      setTitle(r.data.title); setContent(r.data.content);
      setTags(r.data.tags.join(', ')); setPinned(r.data.pinned); setArchived(r.data.archived);
    }).catch(console.error);
  }, [id]);

  // autosave (every 5s after change)
  useEffect(()=>{
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = setTimeout(() => {
      handleSave(true).catch(()=>{});
    }, 5000);
    return ()=> clearTimeout(autosaveTimerRef.current);
  }, [title, content, tags, pinned, archived]);

  const handleSave = async (silent=false) => {
    const payload = { title, content, tags: tags.split(',').map(t=>t.trim()).filter(Boolean), pinned, archived };
    try {
      if (id) {
        await api.put(`/notes/${id}`, payload);
      } else {
        const res = await api.post(`/notes`, payload);
        navigate(`/edit/${res.data._id}`);
      }
      if (!silent) alert('Saved');
    } catch (err){ console.error(err); if(!silent) alert('Save failed'); }
  };

  const handleDelete = async () => {
    if (!id) return navigate('/');
    if (!window.confirm('Delete note?')) return;
    await api.delete(`/notes/${id}`);
    navigate('/');
  };

  return (
    <div>
      <input className="title" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Note title" />
      <div className="toolbar">
        <label><input type="checkbox" checked={pinned} onChange={e=>setPinned(e.target.checked)} /> Pin</label>
        <label><input type="checkbox" checked={archived} onChange={e=>setArchived(e.target.checked)} /> Archive</label>
        <button onClick={()=>handleSave(false)}>Save</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
      <ReactQuill theme="snow" value={content} onChange={setContent} />
      <input className="tags" placeholder="tags, comma, separated" value={tags} onChange={e=>setTags(e.target.value)} />
    </div>
  );
}
