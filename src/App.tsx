import HeroBanner from './components/HeroBanner'
import Navbar from './components/Navbar'
import TrendingPlants from './components/TrendingPlants'
import TopSelling from './components/TopSelling'
import CustomerReviews from './components/CustomerReviews'
import OurBest from './components/OurBest'
import Footer from './components/Footer'


function App() {

  return (
    <>
     <div className='bg-[#1a2e1a] min-h-screen'>
      <Navbar/>
      <HeroBanner/>
      <TrendingPlants/>
      <TopSelling/>
      <CustomerReviews/>
      <OurBest/>
      <Footer/>
     </div>
    </>
  )
}

export default App
