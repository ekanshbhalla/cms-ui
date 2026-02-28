import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ContentContext } from '../context/ContentContext';
import { Save, Send, Loader2 } from 'lucide-react';

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { articles, saveArticle } = useContext(ContentContext);

  const [formData, setFormData] = useState({ title: '', body: '', status: 'draft' });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      const existing = articles.find(a => a.id === parseInt(id));
      if (existing) setFormData(existing);
    }
  }, [id, articles]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); 
  };

  const handleAction = async (targetStatus) => {
    if (formData.title.length < 5) return setError('Title must be at least 5 characters long.');
    if (formData.body.length < 20) return setError('Content body must be at least 20 characters long.');

    setIsSaving(true);
    await saveArticle({ ...formData, status: targetStatus });
    setIsSaving(false);
    navigate('/'); 
  };

  return (
    <div className="editor-container">
      <div className="editor-paper">
        <h2>{id ? 'Edit Content' : 'Create New Content'}</h2>
        <br/>
        
        {/* ARIA-LIVE ensures screen readers read this error out loud immediately */}
        {error && <div className="error-message" role="alert" aria-live="assertive">{error}</div>}

        <div className="form-group">
          <label htmlFor="title-input">Title</label>
          <input 
            id="title-input"
            type="text" 
            name="title"
            value={formData.title} 
            onChange={handleChange}
            className="form-control"
            placeholder="Enter an engaging title..."
            aria-required="true"
            aria-invalid={error.includes('Title') ? "true" : "false"}
          />
        </div>

        <div className="form-group">
          <label htmlFor="body-input">Content Body</label>
          <textarea 
            id="body-input"
            name="body"
            value={formData.body} 
            onChange={handleChange}
            className="form-control"
            placeholder="Start writing..."
            aria-required="true"
            aria-invalid={error.includes('body') ? "true" : "false"}
          />
        </div>

        {formData.lastSaved && (
          <div className="timestamp" aria-live="polite">Last saved: {new Date(formData.lastSaved).toLocaleTimeString()}</div>
        )}

        <div className="editor-actions">
          <button 
            onClick={() => handleAction('draft')}
            disabled={isSaving}
            aria-busy={isSaving}
            className={`btn-secondary ${isSaving ? 'btn-disabled' : ''}`}
          >
            {isSaving ? <Loader2 className="loader" size={18} aria-hidden="true" /> : <Save size={18} aria-hidden="true" />}
            Save as Draft
          </button>
          <button 
            onClick={() => handleAction('published')}
            disabled={isSaving}
            aria-busy={isSaving}
            className={`btn-primary ${isSaving ? 'btn-disabled' : ''}`}
          >
            {isSaving ? <Loader2 className="loader" size={18} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
            Publish Now
          </button>
        </div>
      </div>
    </div>
  );
}