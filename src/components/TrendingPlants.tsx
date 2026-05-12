import desk from '../assets/desk.png'
import cactus from '../assets/cactus.png'
import { ShoppingBasket} from  'lucide-react'

function TrendingPlants() {
  return (
    <div className="px-40 py-24">
        <h2 className="text-white text-2xl font-semibold text-center mb-8">Our Trendy plants</h2>

    <div className="flex flex-col gap-8 ">
      
      <div className='flex gap-4 justify-center border-2 border-white rounded-full bg-white/5  backdrop-blur-1xl '>
        <div className='w-100 h-full object-contain '>
            <img src={desk} alt="for your desk " />
        </div>
      <div className='flex flex-col justify-center'>
        <h2 className='text-white font-semibold text-4xl'>For Your Desks Decorations</h2>
        <p className='text-white text-xs mt-5'>I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</p>
        <p className='text-white mt-4 text-3xl'>Rs. 599/-</p>
        <div className='flex gap-4'>
            <button className="text-white border-2 border-white px-4 py-2 rounded-2xl  text-sm mt-2">
            Explore
          </button>
         <div className='mt-2 border border-white px-2 py-2 rounded-md'>
             <ShoppingBasket size={22} className='text-white'/>
         </div>

        </div>
      </div>
       
      </div>

      {/* 2nd */}

      <div className='flex gap-4   justify-center border-2 border-white rounded-full bg-white/5  backdrop-blur-1xl'>
        
      <div className='flex flex-col justify-center '>
        <h2 className='text-white font-semibold text-4xl'>For Your Desks Decorations</h2>
        <p className='text-white text-xs mt-5'>The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming</p>
        <p className='text-white mt-4 text-3xl'>Rs. 399/-</p>
        <div className='flex gap-4'>
            <button className="text-white border-2 border-white px-4 py-2 rounded-2xl  text-sm mt-2">
            Explore
          </button>
         <div className='mt-2 border border-white px-2 py-2 rounded-md'>
             <ShoppingBasket size={22} className='text-white'/>
         </div>

        </div>
      </div>

      <div className='w-100 h-full object-contain'>
            <img src={cactus} alt="for your desk " />
        </div>
       
      </div>




    </div>

    </div>
  )
}

export default TrendingPlants