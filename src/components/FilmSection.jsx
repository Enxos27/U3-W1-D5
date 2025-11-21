import { Component } from 'react'
import { Container, Row, Spinner, Alert } from 'react-bootstrap'
import SingleFilm from './SingleFilm'


class FilmSection extends Component {
state = {
   film: [], 
    loading: true,
    error: false,
  }
  
    getFilm = function () {
        const URL = "http://www.omdbapi.com/?apikey=cc5544a&s="
         const id = this.props.saga
    fetch(URL+id)
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('la chiamata non è ok: ' + response.status)
        }
      })
      .then((arrayOfFilm) => {
         this.setState({
          film: arrayOfFilm.Search,
        loading: false,
        })
      })
      .catch((err) => {
        console.log('Errore nella chiamata', err)
         this.setState({
          loading: false,
          error: true,
        })
      })
  }

  componentDidMount() {
    console.log('SONO COMPONENTDIDMOUNT')
    this.getFilm()
  }


   render() {
    return(
        <Row>
            <Container className=' d-lg-flex overflow-auto'>
                 {this.state.loading && (
                <div className="text-center">
                  <Spinner animation="border" variant="success" />
                </div>)}

            {!this.state.loading && (<>{this.state.error ? 
            (<Alert variant="danger">Errore nel caricamento</Alert>) : ( <></> )}
              </>)}
           {this.state.film.map((film) => {
            return(
                 <SingleFilm key={film.imdbID} film={film} />
            )
           })}
          </Container>
        </Row>

    )
   } 
}

export default FilmSection