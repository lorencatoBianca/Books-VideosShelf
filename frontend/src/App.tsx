import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NavBar } from './components/NavBar';
//import { BookPage } from './pages/BookPage';
//import { VideoPage } from './pages/VideoPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <NavBar />
        <Routes>
          <Route path="/" element={<div className="home-placeholder"><h1>Welcome to Book&VideoShelf</h1><p>Select a sample from the navigation bar.</p></div>} />
         {/*   <Route path="/book/:id" element={<BookPage />} />
          <Route path="/video/:id" element={<VideoPage />} />*/}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
