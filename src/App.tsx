import HeroBanner from './components/HeroBanner'
import Navbar from './components/Navbar'
import TrendingPlants from './components/TrendingPlants'
import TopSelling from './components/TopSelling'
import CustomerReviews from './components/CustomerReviews'
import OurBest from './components/OurBest'
import Footer from './components/Footer'
import bg from './assets/bg.jpg'


function App() {

  return (
    <>
     <div className='bg-[#1a2e1a] min-h-screen'>
      <div className='min-h-screen w-full '
      style={{
        backgroundImage:`url(${bg})`,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
      <Navbar/>
      <HeroBanner/>
      <TrendingPlants/>
      </div>
      <TopSelling/>
      <CustomerReviews/>
      <OurBest/>
      <Footer/>
     </div>
    </>
  )
}

export default App
