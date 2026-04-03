import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export function BookPage() {
  const { id } = useParams();
  const [book, setBook] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/books/${id}`)
      .then(res => res.json())
      .then(data => setBook(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!book) return <div className="page-container loading">Loading...</div>;

  return (
    <div className="page-container fade-in">
      <div className="content-header glassmorphism">
        <img src={book.coverUrl} alt="Cover" className="cover-img" />
        <div className="info">
          <h1>{book.title}</h1>
          <h3 className="subtitle">{book.author}</h3>
          <p>{book.description}</p>
        </div>
      </div>
      <div className="forum-section glassmorphism">
        <h2>Discussion Forum</h2>
        <div className="forum-placeholder">
          <p>Join the discussion about {book.title}!</p>
          <textarea placeholder="Share your thoughts..."></textarea>
          <button className="primary-btn">Post Comment</button>
        </div>
      </div>
    </div>
  );
}
