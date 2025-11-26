import { useNavigate } from 'react-router-dom'
  
const SingleFilm = ({ film }) => {
  const navigate = useNavigate()


  return (
    <img
              src={film.Poster}
              width="auto"
              height="300px"
              className=" rounded mx-2"
              alt="Series"
              onClick={() => navigate(`/filmDetails/${film.imdbID}`)}
            />
);
}

export default SingleFilm