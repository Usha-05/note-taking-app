import React, {useEffect, useState, useCallback} from 'react';
import api from '../api/api';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';

export default function NotesList(){
  const [notes, setNotes] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async (search='')=>{
    setLoading(true);
    try {
      const res = await api.get('/notes', { params: { q: search, sort: 'updatedAt', order: 'desc' }});
      setNotes(res.data);
    } catch (err) { console.error(err); }
    setLoading(false);
  },[]);

  useEffect(()=> { fetch(); }, [fetch]);

  return (
    <div>
      <SearchBar onSearch={(val)=>{ setQ(val); fetch(val); }} />
      <div className="notes-grid">
        {loading ? <div>Loading...</div> : notes.map(n => <NoteCard key={n._id} note={n} onRefresh={() => fetch(q)} />)}
      </div>
    </div>
  );
}
