import 'bootstrap/dist/css/bootstrap.min.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import HomePage from './components/HomePage';
import ProfileIndex from './profileComponents/ProfileIndex';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MovieDetails from './components/MovieDetails';
import TvShow from './components/Tv-Show';

function App() {
 
// per verificare il funzionamento, commentare un tag e scommentare l'altro, cosi da poter visualizzare le due pagine --> HomePage & Profile
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfileIndex />} />
        <Route path="/tv-show/:saga" element={<TvShow />} />
        <Route path="/filmDetails/:filmID" element={<MovieDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
