import { Col, Container, Row} from 'react-bootstrap'
import Dropdown from 'react-bootstrap/Dropdown';

function GeneralSection () {
return(
    <Container fluid className='m-0'>
        <Row>
          <div
            className="bg-dark text-white border-0 justify-content-between d-flex align-items-center p-3"
          >
            <Col className='justify-content-start d-flex align-items-start mt-4'>
              <h2 className="fs-1">TV Shows</h2>


              <div className="d-relative px-3">
                 <Dropdown>
                    <Dropdown.Toggle variant="secondary" id="dropdown-basic" className=' bg-black text-white mt-2 ms-3'>
                       Generes
                    </Dropdown.Toggle>

                   <Dropdown.Menu className=' bg-black text-white'>
                       <Dropdown.Item href="#/action-1" className='bg-black text-white'>Action</Dropdown.Item>
                       <Dropdown.Item href="#/action-2" className='bg-black text-white'>Horror</Dropdown.Item>
                       <Dropdown.Item href="#/action-3" className='bg-black text-white'>Commedy</Dropdown.Item>
                   </Dropdown.Menu>
                 </Dropdown>
              </div>
            </Col>
            <i
              className="bi bi-list bg-dark text-white border border-2 border-secondary px-3 py-1"
            ></i>
            <i
              className="bi bi-grid bg-dark text-white border border-2 border-secondary px-3 py-1"
            ></i>
          </div>
        </Row>
    </Container>
    )
}

export default GeneralSection