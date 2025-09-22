import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import NotesList from './pages/NotesList';
import NoteEditor from './pages/NoteEditor';

export default function App(){
  return (
    <BrowserRouter>
      <header className="topbar">
        <Link to="/"><h1>Notes</h1></Link>
        <Link to="/new" className="btn">New Note</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<NotesList/>}/>
          <Route path="/new" element={<NoteEditor/>}/>
          <Route path="/edit/:id" element={<NoteEditor/>}/>
        </Routes>
      </main>
    </BrowserRouter>
  );
}
