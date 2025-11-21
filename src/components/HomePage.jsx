import Footer from './Footer'
import NavBar from './NavBar'
import GeneralSection from './GeneralSection'
import FilmSection from './FilmSection';

function HomePage() {
  return (
    <>
    <NavBar illuminaLink={'Home'}></NavBar>
    <GeneralSection></GeneralSection>
    <h3 className="text-white my-4 mx-2 ">Tranding Now</h3>
    <FilmSection saga={"Star wars"}></FilmSection>
    <h3 className="text-white my-4 mx-2">Watch It Again</h3>
    <FilmSection saga={"Shameless"}></FilmSection>
    <h3 className="text-white my-4 mx-2">New Releases</h3>
    <FilmSection saga={"Thor"}></FilmSection>
      <Footer></Footer>
    </>
  )
}

export default HomePage
