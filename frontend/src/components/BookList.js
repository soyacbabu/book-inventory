import React, { useState } from 'react';

export default function BookList({ books, onEdit, onDelete }) {
  const [filter, setFilter] = useState('');

  const filtered = books.filter(b => {
    if (!filter) return true;
    const q = filter.toLowerCase();
    return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.genre.toLowerCase().includes(q);
  });

  return (
    <div className="card">
      <div className="list-header">
        <input placeholder="Search by title, author or genre" value={filter} onChange={(e) => setFilter(e.target.value)} />
      </div>
      <table className="book-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(book => (
            <tr key={book._id} className={book.stock === 0 ? 'out-of-stock' : ''}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.price}</td>
              <td>{book.stock}</td>
              <td>{book.publishedYear || '-'}</td>
              <td>
                <button className="btn" onClick={() => onEdit(book)}>Edit</button>
                <button className="btn btn-danger" onClick={() => onDelete(book)}>Delete</button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan="7" style={{ textAlign: 'center' }}>No books found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
