import React, { useState } from 'react';
import api from '../api';

export default function EditBookModal({ book, onClose, onSaved }) {
  const [form, setForm] = useState({ ...book });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        author: form.author,
        genre: form.genre,
        price: Number(form.price),
        stock: Number(form.stock),
        publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
      };
  const res = await api.put(`/books/${book._id}`, payload);
      onSaved(res.data);
    } catch (err) {
      console.error(err);
      alert('Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Edit Book</h3>
        <div className="row">
          <input name="title" value={form.title} onChange={handleChange} />
          <input name="author" value={form.author} onChange={handleChange} />
        </div>
        <div className="row">
          <input name="genre" value={form.genre} onChange={handleChange} />
          <input name="price" type="number" value={form.price} onChange={handleChange} />
        </div>
        <div className="row">
          <input name="stock" type="number" value={form.stock} onChange={handleChange} />
          <input name="publishedYear" type="number" value={form.publishedYear || ''} onChange={handleChange} />
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}
