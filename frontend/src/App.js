import React, { useEffect, useState } from 'react';
import api from './api';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import './index.css';

function App() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showDelete, setShowDelete] = useState({ show: false, book: null });

  const fetchBooks = async () => {
    try {
      const res = await api.get('/books');
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch books');
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = (book) => setBooks(prev => [book, ...prev]);
  const updateBook = (updated) => setBooks(prev => prev.map(b => (b._id === updated._id ? updated : b)));
  const removeBook = (id) => setBooks(prev => prev.filter(b => b._id !== id));

  const handleDeleteConfirmed = async (book) => {
    try {
      await api.delete(`/books/${book._id}`);
      removeBook(book._id);
      setShowDelete({ show: false, book: null });
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div className="container">
      <h1>Book Inventory</h1>
      <AddBookForm onAdd={addBook} />
      <div className="summary">
        <div>Total books: {books.length}</div>
        <div>Out of stock: {books.filter(b => b.stock === 0).length}</div>
      </div>
      <BookList
        books={books}
        onEdit={(book) => setEditing(book)}
        onDelete={(book) => setShowDelete({ show: true, book })}
      />

      {editing && (
        <EditBookModal
          book={editing}
          onClose={() => setEditing(null)}
          onSaved={(updated) => { updateBook(updated); setEditing(null); }}
        />
      )}

      {showDelete.show && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete "{showDelete.book.title}"?</p>
            <div className="modal-actions">
              <button className="btn" onClick={() => setShowDelete({ show: false, book: null })}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDeleteConfirmed(showDelete.book)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
