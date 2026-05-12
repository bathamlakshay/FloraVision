import agloma from '../assets/agloma.png'
import { ShoppingBasket} from  'lucide-react'
import plantai from '../assets/plantai.png'
import cactus from '../assets/cactus.png'
import swisscheese from '../assets/swisscheese.png'
import Sansevieriaplant from '../assets/Sansevieriaplant.png'
import Agaveplant from '../assets/Agaveplant.png'

function TopSelling() {
  return (
    <div className="px-12 py-16">
      <h1 className="text-white text-4xl text-center font-semibold mb-8">
        Our Top Selling Plants
      </h1>

      <div className="grid grid-cols-3 gap-6">
      <div className='border-2 border-white rounded-2xl px-10'>
        <div>
            <img src={agloma} alt="aglaonema" />
        </div>
        <div className='flex flex-col text-white'>
            <p className='text-2xl'>Aglaonema plant</p>
            <p>The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care</p>
            <div className='flex justify-between'>
                <p className='text-2xl'>Rs. 300/-</p>
                <span>
                <ShoppingBasket size={25} className='mt-1'/>
                </span>
            </div>
        </div>
      </div>

      <div className='border-2 border-white rounded-2xl px-10'>
        <div>
            <img src={plantai} alt="aglaonema" />
        </div>
        <div className='flex flex-col text-white'>
            <p>Plantain Lilies</p>
            <p>Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,</p>
            <div className='flex justify-between'>
                <p>Rs. 380/-</p>
                <span>
                <ShoppingBasket size={22}/>
                </span>
            </div>
        </div>
      </div>

      <div className='border-2 border-white rounded-2xl px-10'>
        <div>
            <img src={cactus} alt="aglaonema" />
        </div>
        <div className='flex flex-col text-white'>
            <p>Cactus </p>
            <p>It is known for their ability to thrive in arid environments</p>
            <div className='flex justify-between'>
                <p>Rs. 259/-</p>
                <span>
                <ShoppingBasket size={22}/>
                </span>
            </div>
        </div>
      </div>

      <div className='border-2 border-white rounded-2xl px-10'>
        <div>
            <img src={swisscheese} alt="aglaonema" />
        </div>
        <div className='flex flex-col text-white'>
            <p>Swiss cheese Plant </p>
            <p>It is a popular tropical houseplant known for its distinctive, perforated leaves</p>
            <div className='flex justify-between'>
                <p>Rs. 400/-</p>
                <span>
                <ShoppingBasket size={22}/>
                </span>
            </div>
        </div>
      </div>

      <div className='border-2 border-white rounded-2xl px-10'>
        <div>
            <img src={Sansevieriaplant} alt="aglaonema" />
        </div>
        <div className='flex flex-col text-white'>
            <p>Sansevieria plant </p>
            <p>It is a popular indoor plant admired for its striking appearance and low-maintenance nature.</p>
            <div className='flex justify-between'>
                <p>Rs. 450/-</p>
                <span>
                <ShoppingBasket size={22}/>
                </span>
            </div>
        </div>
      </div>

      <div className='border-2 border-white rounded-2xl px-10'>
        <div>
            <img src={Agaveplant} alt="aglaonema" />
        </div>
        <div className='flex flex-col text-white'>
            <p>Agave plant </p>
            <p>The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.</p>
            <div className='flex justify-between'>
                <p>Rs. 359/-</p>
                <span>
                <ShoppingBasket size={22}/>
                </span>
            </div>
        </div>
      </div>
      





      </div>

      

    </div>
  );
}

export default TopSelling;
