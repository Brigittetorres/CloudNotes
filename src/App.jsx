import { useState, useEffect } from 'react';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('notes');
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setNotes([{ id: Date.now(), title, content, date: new Date().toLocaleString() }, ...notes]);
    setTitle('');
    setContent('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef5ff 100%)', minHeight: '100vh', fontFamily: '"Inter", sans-serif', padding: '20px', color: '#1e293b' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '32px', marginTop: '20px' }}>
          <h1 style={{ fontSize: '2.4rem', fontWeight: '800', background: 'linear-gradient(90deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>☁️ CloudNotes</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Tus ideas, siempre contigo. Sin cuenta. Sin complicaciones.</p>
        </header>

        <form onSubmit={addNote} style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', marginBottom: '32px' }}>
          <input
            type="text"
            placeholder="Título de la nota..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '14px 16px', fontSize: '1.1rem', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '16px' }}
          />
          <textarea
            placeholder="Escribe algo increíble..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            style={{ width: '100%', padding: '14px 16px', fontSize: '1rem', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '16px' }}
          />
          <button
            type="submit"
            style={{ width: '100%', padding: '14px', fontSize: '1.05rem', fontWeight: '600', color: 'white', background: 'linear-gradient(90deg, #2563eb, #7c3aed)', border: 'none', borderRadius: '12px', cursor: 'pointer' }}
            disabled={!title.trim() || !content.trim()}
          >
            ✨ Guardar Nota
          </button>
        </form>

        <div style={{ display: 'grid', gap: '20px' }}>
          {notes.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📝</div>
              <p style={{ fontSize: '1.2rem', fontWeight: '500' }}>No hay notas aún.</p>
              <p style={{ fontSize: '0.95rem', color: '#a0aec0' }}>Comienza escribiendo algo arriba.</p>
            </div>
          ) : (
            notes.map(note => (
              <div key={note.id} style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>{note.title}</h3>
                  <button
                    onClick={() => deleteNote(note.id)}
                    style={{ background: '#f1f5f9', border: 'none', width: '28px', height: '28px', borderRadius: '50%', fontSize: '16px', color: '#94a3b8', cursor: 'pointer' }}
                  >
                    ✕
                  </button>
                </div>
                <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: '12px' }}>{note.content}</p>
                <small style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{note.date}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}