import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import logo from '../../public/netflix_logo.png'
import avatar from '../../public/avatar.png'
import { Link, useLocation,useNavigate } from 'react-router-dom'

const NavBar = () => {
  const location = useLocation()
    const navigate = useNavigate()
   
  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" data-bs-theme="dark">
      <Container fluid={true}>
        <Navbar.Brand href="#home"><img
              src={logo}
              width="100"
              height="auto"
              className="d-inline-block align-top"
              alt="Netflix logo"
              onClick={() => navigate(`/`)}
            /></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Link
              to="/"
              className={
                location.pathname === '/' ? 'nav-link active' : 'nav-link'
              }
              // active={props.illuminaLink === 'Admin' ? true : false}
            >
              Home
            </Link>
            <Link
              to="/tv-show/Harry Potter"
              className={
                location.pathname === '/tv-show/Harry%20Potter' ? 'nav-link active' : 'nav-link'
              }
              // active={props.illuminaLink === 'Tv Show' ? true : false}
            >
              Tv Show
            </Link>
            <Link
              to="/movies"
              className={
                location.pathname === '/movies' ? 'nav-link active' : 'nav-link'
              }
              // active={props.illuminaLink === 'Movies' ? true : false}
            >
              Movies
            </Link>
            <Link
              to="/recently-added"
              className={
                location.pathname === '/recently-added' ? 'nav-link active' : 'nav-link'
              }
              // active={props.illuminaLink === 'Recently Added' ? true : false}
            >
              Recently Added
            </Link>
             <Link
              to="/my-list"
              className={
                location.pathname === '/my-list' ? 'nav-link active' : 'nav-link'
              }
              // active={props.illuminaLink === 'My List' ? true : false}
            >
              My List
            </Link>
          </Nav>
        </Navbar.Collapse>
        <a href="#"> <i className="bi bi-search bg-dark text-white"></i></a>
          <span className="text-white-50 mx-3">KIDS</span>
          <a href="#"> <i className="bi bi-bell bg-dark text-white"></i></a>
          <a href="#">
            <img
              src={avatar}
              className="img-fluid rounded mx-3"
             width="30px"
             height="auto"
              alt="Profile Logo"
               onClick={() => navigate(`/profile`)}
          /></a>
      </Container>
    </Navbar>
  )
}

export default NavBar