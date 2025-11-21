import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import logo from '../../public/netflix_logo.png'
import avatar from '../../public/avatar.png'

const NavBar = (props) => {
  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" data-bs-theme="dark">
      <Container fluid={true}>
        <Navbar.Brand href="#home"><img
              src={logo}
              width="100"
              height="auto"
              className="d-inline-block align-top"
              alt="Netflix logo"
            /></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              href="#home"
              active={props.illuminaLink === 'Home' ? true : false}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="#Tv Show"
              active={props.illuminaLink === 'Tv Show' ? true : false}
            >
              Tv Show
            </Nav.Link>
            <Nav.Link
              href="#Movies"
              active={props.illuminaLink === 'Movies' ? true : false}
            >
              Movies
            </Nav.Link>
            <Nav.Link
              href="#Recently Added"
              active={props.illuminaLink === 'Recently Added' ? true : false}
            >
              Recently Added
            </Nav.Link>
             <Nav.Link
              href="#admin"
              active={props.illuminaLink === 'My List' ? true : false}
            >
              My List
            </Nav.Link>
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
          /></a>
      </Container>
    </Navbar>
  )
}

export default NavBar