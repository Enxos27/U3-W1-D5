import { Col, Button, Form } from 'react-bootstrap'

const InfoProfile = () => (
    <Col xs={8} className=" justify-content-center align-items-start d-flex flex-column"
          >
            <h3 className="text-white pt-2 bg-secondary w-75 text-start pb-2 ps-2">
              Strive Student
            </h3>
              <label className="text-white-50 text-start fs-3 mt-2">Language:</label>
             <select name="document-list" id="document-list" className="text-start bg-black text-white p-2 px-4">
              <option value="engl" className="bg-dark text-white">English</option>
              <option value="spa">Spanish</option>
              <option value="fr">French</option>
            </select>

            <hr className="text-white mt-4 w-75" />
            <p className="text-white-50 text-start fs-4">Maturity Settings:</p>
            <Button className=" btn-light bg-secondary border-0 text-white">
              ALL MATURITY RATINGS
            </Button>
            <p className="text-white my-3" style={{ textWrap: 'pretty' }}>
              Show titles of all maturity ratings for this profile.
            </p>
            <Button
              className=" btn-dark border border-1 border-secondary text-white-50 py-2 px-4"
            >
              EDIT
            </Button>
            <hr className="text-white mt-4 w-75" />
            <h3 className="text-white-50">Autoplay controls</h3>
            <Form>
                <Form.Check
                    type="checkbox"
                      id="checkBox"
                     label=" Autoplay next episode in a series on this device."
                     className='text-white-50'>
                </Form.Check>
            </Form>
            <Form>
                <Form.Check
                    type="checkbox"
                      id="checkBox"
                     label="Autoplay previews while browsing on all devices."
                     className='text-white-50'>
                </Form.Check>
            </Form>
          </Col>

);

export default InfoProfile