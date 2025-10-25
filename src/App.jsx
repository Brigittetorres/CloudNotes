import { useState, useEffect } from 'react';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Cargar notas guardadas
  useEffect(() => {
    const saved = localStorage.getItem('notes');
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  // Guardar notas en localStorage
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
    <div
      style={{
        background: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: '"Inter", sans-serif',
        color: '#1e293b',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '720px',
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.05)',
          padding: '40px',
        }}
      >
        <header style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: 'linear-gradient(90deg, #2563eb, #7c3aed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ☁️ CloudNotes
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem', marginTop: '8px' }}>
            Tus ideas, siempre contigo.
          </p>
        </header>

        <form
          onSubmit={addNote}
          style={{
            background: '#f9fafb',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '32px',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.03)',
          }}
        >
          <input
            type="text"
            placeholder="Título de la nota..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px',
              fontSize: '1.1rem',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              marginBottom: '16px',
              outlineColor: '#7c3aed',
            }}
          />
          <textarea
            placeholder="Escribe algo increíble..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            style={{
              width: '100%',
              padding: '14px 16px',
              fontSize: '1rem',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              marginBottom: '16px',
              outlineColor: '#2563eb',
            }}
          />
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '1.05rem',
              fontWeight: '600',
              color: 'white',
              background: 'linear-gradient(90deg, #2563eb, #7c3aed)',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              opacity: !title.trim() || !content.trim() ? 0.6 : 1,
            }}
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
              <p style={{ fontSize: '0.95rem', color: '#a0aec0' }}>
                Comienza escribiendo algo arriba.
              </p>
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                  transition: 'all 0.25s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <h3
                    style={{
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      color: '#1e293b',
                      margin: 0,
                    }}
                  >
                    {note.title}
                  </h3>
                  <button
                    onClick={() => deleteNote(note.id)}
                    style={{
                      background: '#f1f5f9',
                      border: 'none',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      fontSize: '16px',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      transition: 'background 0.3s ease, color 0.3s ease',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = '#fee2e2';
                      e.currentTarget.style.color = '#ef4444';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = '#f1f5f9';
                      e.currentTarget.style.color = '#94a3b8';
                    }}
                  >
                    ✕
                  </button>
                </div>
                <p
                  style={{
                    fontSize: '1rem',
                    color: '#475569',
                    lineHeight: 1.6,
                    whiteSpace: 'pre-wrap',
                    marginBottom: '12px',
                  }}
                >
                  {note.content}
                </p>
                <small style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{note.date}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
