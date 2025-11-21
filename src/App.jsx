import 'bootstrap/dist/css/bootstrap.min.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import HomePage from './components/HomePage';
import ProfileIndex from './profileComponents/ProfileIndex';

function App() {
 
// per verificare il funzionamento, commentare un tag e scommentare l'altro, cosi da poter visualizzare le due pagine --> HomePage & Profile
  return (
    <>
    <HomePage></HomePage>
    {/* <ProfileIndex></ProfileIndex> */}
    </>
  )
}

export default App
