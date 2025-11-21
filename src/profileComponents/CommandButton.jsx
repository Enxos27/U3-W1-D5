import { Container, Col, Button} from 'react-bootstrap'


const CommandButton = () => (
    <Container className='w-75'>
          <hr className="text-white w-100 mt-5" />
          <Button
            className=" btn-light mb-5 border border-1 border-light-subtle mx-3 fs-4 px-4 py-2"
          >
            SAVE
          </Button>
          <Button
            className=" btn-dark mb-5 text-white-50 border border-1 border-light-subtle mx-3 fs-4 p-2"
          >
            CANCEL
          </Button>
          <Button
            className=" btn-dark mb-5 text-white-50 border border-1 border-light-subtle mx-3 fs-4 p-2"
          >
            DELETE PROFILE
          </Button>
        </Container>

);

export default CommandButton


