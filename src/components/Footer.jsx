import { Col, Container, Row, Button} from 'react-bootstrap'

function Footer() {

    return(
         <footer className="bg-dark text-center w-100 mt-4">
            <Container className='text-start my-4'>
                <Container className='my-4 p-0'>
          <i className="bi bi-facebook bg-dark text-white-50 fs-4 mx-2"></i>
          <i className="bi bi-instagram bg-dark text-white-50 fs-4 mx-2"></i>
          <i className="bi bi-twitter bg-dark text-white-50 fs-4 mx-2"></i>
          <i className="bi bi-youtube bg-dark text-white-50 fs-4 mx-2"></i>
        </Container>

        <Row className='row-cols-4 g-5 g-sm-2 g-md-0'>
         <Col>
            <p className="text-white-50">Audio and Subtitles</p>
            <p className="text-white-50">Media Center</p>
            <p className="text-white-50">Privacy</p>
            <p className="text-white-50">Contact Us</p>
         </Col>
           <Col>
            <p className="text-white-50">Audio Description</p>
            <p className="text-white-50">Investor Relations</p>
            <p className="text-white-50">Legal Notices</p>
          </Col>
          <Col>
            <p className="text-white-50">Help Center</p>
            <p className="text-white-50">Jobs</p>
            <p className="text-white-50">Cookie Preferences</p>
         </Col>
          <Col>
            <p className="text-white-50">Gift Cards</p>
            <p className="text-white-50">Terms of Use</p>
            <p className="text-white-50">Corporate Information</p>
          </Col>
        </Row>
        <div className="text-start">
          <Button
            className="btn-secondary bg-dark border border-white my-4 text-white-50"
          >
            Service Code
          </Button>
          <p className="text-white-50 mb-4">© 1997-2024 Netflix, Inc.</p>
        </div>
      </Container>
    </footer>
    )

}

export default Footer