import { Col } from 'react-bootstrap'
import avatar from '../../public/avatar.png'

const ProfilePic = () => (
    <Col xs={4} className='p-0 position-relative'>
        <img
              src={avatar}
              width="200px"
              height="auto"
              className="img-fluid p-0 position-absolute end-0 pe-2"
              alt="AvatarPic"
            />
    </Col>

);

export default ProfilePic