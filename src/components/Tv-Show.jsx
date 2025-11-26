
import { Container, Row, Spinner, Alert } from 'react-bootstrap'
import SingleFilm from './SingleFilm'
import { useEffect, useState } from 'react'
import {  useParams } from 'react-router-dom'
import NavBar from './NavBar'
import GeneralSection from './GeneralSection'
import Footer from './Footer'


const FilmSection = function () {
 const params = useParams()
  console.log('PARAMETRI ROTTA', params)
 const [film, setFilm] = useState([])
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState(false)
  
    const getFilm = function () {
        const URL = "http://www.omdbapi.com/?apikey=cc5544a&s="
         const id = params.saga
    fetch(URL+id)
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('la chiamata non è ok: ' + response.status)
        }
      })
      .then((arrayOfFilm) => {
        setFilm(arrayOfFilm.Search)
        setLoading(false)
      })
      .catch((err) => {
        console.log('Errore nella chiamata', err)
        setError(true)
        setLoading(false)
      })
  }

  useEffect(() => {
    getFilm()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])




 
    return(
        <>
        <NavBar illuminaLink={'Tv Show'} />
        <GeneralSection />
        <h3 className="text-white my-4 mx-2 ">Tranding Now</h3>
          <Row className='pb-5'>
            <Container className=' d-lg-flex overflow-auto'>
                 {loading && (
                <div className="text-center">
                  <Spinner animation="border" variant="success" />
                </div>)}

            {!loading && (<>{error ? 
            (<Alert variant="danger">Errore nel caricamento</Alert>) : ( <></> )}
              </>)}
           {film.map((film) => {
            return(
                 <SingleFilm key={film.imdbID} film={film} />
            )
           })}
          </Container>
        </Row>
        <Footer />
        </>

    )
   } 


export default FilmSection