import React, { useState } from 'react';
import api from '../api';

const initial = { title: '', author: '', genre: '', price: '', stock: '', publishedYear: '' };

export default function AddBookForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // basic client-side validation
    if (!form.title || !form.author || !form.genre || form.price === '') return alert('Please fill required fields');
    const payload = {
      title: form.title,
      author: form.author,
      genre: form.genre,
      price: Number(form.price),
      stock: form.stock === '' ? 0 : Number(form.stock),
      publishedYear: form.publishedYear === '' ? undefined : Number(form.publishedYear)
    };
    setLoading(true);
    try {
      const res = await api.post('/books', payload);
      onAdd(res.data);
      setForm(initial);
    } catch (err) {
      console.error(err);
      alert('Add failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="row">
        <input name="title" placeholder="Title *" value={form.title} onChange={handleChange} />
        <input name="author" placeholder="Author *" value={form.author} onChange={handleChange} />
      </div>
      <div className="row">
        <input name="genre" placeholder="Genre *" value={form.genre} onChange={handleChange} />
        <input name="price" placeholder="Price *" type="number" value={form.price} onChange={handleChange} />
      </div>
      <div className="row">
        <input name="stock" placeholder="Stock" type="number" value={form.stock} onChange={handleChange} />
        <input name="publishedYear" placeholder="Published Year" type="number" value={form.publishedYear} onChange={handleChange} />
      </div>
      <div className="actions">
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Book'}</button>
      </div>
    </form>
  );
}
