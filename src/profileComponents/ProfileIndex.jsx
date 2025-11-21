import NavBarProfile from "./NavBarProfile"
import { Container, Row } from 'react-bootstrap'
import EditBanner from "./EditBanner"
import ProfilePic from "./ProfilePic"
import InfoProfile from "./InfoProfile"
import CommandButton from "./CommandButton"

function ProfileIndex() {
 

  return (
    <>
    <NavBarProfile illuminaLink={'Home'}></NavBarProfile>
    <Container className="text-center pt-5">
        <EditBanner></EditBanner>
        <Row>
            <ProfilePic></ProfilePic>
            <InfoProfile></InfoProfile>
        </Row>
        <CommandButton></CommandButton>
    </Container>
    </>
  )
}

export default ProfileIndex