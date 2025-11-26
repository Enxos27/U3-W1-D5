import { useNavigate, useParams } from 'react-router-dom'
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Spinner,
} from 'react-bootstrap'
import { useEffect, useState } from 'react'
import NavBarProfile from '../profileComponents/NavBarProfile'
import Footer from './Footer'
import CommentArea from './CommentArea'

const MovieDetails = function () {
  const navigate = useNavigate()
  const params = useParams()
  console.log('PARAMETRI ROTTA', params)

  const [filmToShow, setFilmToShow] = useState(null)
  const [loading, setLoading] = useState(true)

    const getFilm = function () {
        const URL = "http://www.omdbapi.com/?apikey=cc5544a&i="
         const id = params.filmID
    fetch(URL+id)
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('la chiamata non è ok: ' + response.status)
        }
      })
      .then((arrayOfFilm) => {
        console.log('FILM TROVATO', arrayOfFilm)
         setFilmToShow(arrayOfFilm)
        setLoading(false)
      })
      .catch((err) => {
        console.log('Errore nella chiamata', err)
         setLoading(false)
        })
      }
  
  useEffect(() => {
    getFilm()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
    <NavBarProfile />
    <Container className="min-vh-100">
      <title>Dettagli film</title>
      <Row className="justify-content-center my-3">
        <Col xs={6}  className="text-center">
          <h2 className="text-center text-white pb-2">Dettagli del film</h2>
          {loading ? (
            <div className="text-start">
              <Spinner animation="border" variant="success" />
            </div>
          ) : (
            <>
              <Card className="my-3 shadow" >
                <Card.Img variant="top" 
                      src={filmToShow.Poster} style={{ maxHeight: "550px"  }} />
                <Card.Body className="d-flex flex-column flex-grow-1">
                  <Card.Title >{filmToShow.Title}</Card.Title>
                  <Card.Text >{filmToShow.Plot}</Card.Text>
                  <Card.Text >
                    <Badge pill bg="secondary" className="mx-1">
                      {filmToShow.Released}
                    </Badge>
                  </Card.Text>
                  <Button
                  className='mt-auto'
                    variant="primary"
                    onClick={
                      // riporto l'utente nella pagina menu
                      () => navigate('/')
                    }
                  >
                    Torna al menu
                  </Button>
                </Card.Body>
              </Card>

            </>
          )}
        </Col>
        <Col xs={4}>  <CommentArea bookId={params.filmID} ></CommentArea>  </Col>
      </Row>
    </Container>
    <Footer />
    </>
  )
}

export default MovieDetails