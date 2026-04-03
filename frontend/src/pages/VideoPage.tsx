import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export function VideoPage() {
  const { id } = useParams();
  const [video, setVideo] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/videos/${id}`)
      .then(res => res.json())
      .then(data => setVideo(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!video) return <div className="page-container loading">Loading...</div>;

  return (
    <div className="page-container fade-in">
      <div className="content-header glassmorphism">
        <img src={video.posterUrl} alt="Poster" className="cover-img" />
        <div className="info">
          <h1>{video.title}</h1>
          <h3 className="subtitle">Directed by {video.director}</h3>
          <p>{video.description}</p>
        </div>
      </div>
      <div className="forum-section glassmorphism">
        <h2>Discussion Forum</h2>
        <div className="forum-placeholder">
          <p>Join the discussion about {video.title}!</p>
          <textarea placeholder="Share your thoughts..."></textarea>
          <button className="primary-btn">Post Comment</button>
        </div>
      </div>
    </div>
  );
}
