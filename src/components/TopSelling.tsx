import agloma from "../assets/agloma.png";
import { ShoppingBasket } from "lucide-react";
import plantai from "../assets/plantai.png";
import cactus from "../assets/cactus.png";
import swisscheese from "../assets/swisscheese.png";
import Sansevieriaplant from "../assets/Sansevieriaplant.png";
import Agaveplant from "../assets/Agaveplant.png";

function TopSelling() {
  return (
    <div className="px-4 sm:px-8 lg:px-14 py-10 lg:py-16">
      <h1 className="text-white text-3xl text-center font-semibold mb-10 lg:mb-14">
        Our Top Selling Plants
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-16 max-w-6xl w-full mx-auto px-18">
        <div
          className="border-2 border-white/10  p-8 flex flex-col gap-4 rounded-[40px]" 
         style={{
        background: 'rgba(102,102,102,0.3)',
        backdropFilter: 'blur(5px)',
        width: '280px',
        height: '320px'
        
      }}>
          <div className="flex justify-center items-center">
            <img src={agloma} alt="aglaonema" 
            style={{
            width: '220px',
           height: '220px',
           marginTop: '-90px',
           objectFit: 'contain'
            }}/>
          </div>
          <div className="flex flex-col text-white gap-2">
            <p className="text-1xl">Aglaonema plant</p>
            <p className="text-xs" style={{
                width: "110%"
            }}>
              The Aglaonema plant, commonly known as Chinese Evergreen known for
              its attractive foliage and ease of care
            </p>
            <div className="flex justify-between">
              <p >Rs. 300/-</p>
              <span>
                <ShoppingBasket size={25} className="mt-1" />
              </span>
            </div>
          </div>
        </div>

        <div className="border-2 border-white/10  p-8 flex flex-col gap-2 rounded-[40px]" 
         style={{
        background: 'rgba(102,102,102,0.3)',
        backdropFilter: 'blur(5px)',
        width: '280px',
        height: '320px'
        }}>
          <div>
            <img src={plantai} alt="aglaonema" 
            style={{
            width: '220px',
           height: '230px',
           marginTop: '-90px',
           objectFit: 'contain'
            }}/>
          </div>
          <div className="flex flex-col text-white gap-2">
            <p>Plantain Lilies</p>
            <p className="text-xs">
              Hostas are primarily grown for their lush, decorative leaves,
              which come in a wide variety of shapes, sizes,
            </p>
            <div className="flex justify-between">
              <p>Rs. 380/-</p>
              <span>
                <ShoppingBasket size={22} />
              </span>
            </div>
          </div>
        </div>

        <div className="border-2 border-white/10  p-8 flex flex-col gap-4 rounded-[40px]" 
         style={{
        background: 'rgba(102,102,102,0.3)',
        backdropFilter: 'blur(5px)',
        width: '280px',
        height: '320px'
        }}>
          <div>
            <img src={cactus} alt="aglaonema" 
            style={{
            width: '220px',
           height: '230px',
           marginTop: '-90px',
           objectFit: 'contain'
            }}/>
          </div>
          <div className="flex flex-col text-white gap-2">
            <p>Cactus </p>
            <p className="text-xs">It is known for their ability to thrive in arid environments</p>
            <div className="flex justify-between">
              <p>Rs. 259/-</p>
              <span>
                <ShoppingBasket size={22} />
              </span>
            </div>
          </div>
        </div>

        <div className="border-2 border-white/10  p-8 flex flex-col gap-10 rounded-[40px]" 
         style={{
        background: 'rgba(102,102,102,0.3)',
        backdropFilter: 'blur(5px)',
         width: '280px',
        height: '320px'
        }}>
          <div>
            <img src={swisscheese} alt="aglaonema" 
            style={{
            width: '220px',
           height: '195px',
           marginTop: '-90px',
           objectFit: 'contain'
            }}/>
          </div>
          <div className="flex flex-col text-white gap-2">
            <p>Swiss cheese Plant </p>
            <p className="text-xs">
              It is a popular tropical houseplant known for its distinctive,
              perforated leaves
            </p>
            <div className="flex justify-between">
              <p>Rs. 400/-</p>
              <span>
                <ShoppingBasket size={22} />
              </span>
            </div>
          </div>
        </div>

        <div className="border-2 border-white/10  p-8 flex flex-col gap-4 rounded-[40px]" 
         style={{
        background: 'rgba(102,102,102,0.3)',
        backdropFilter: 'blur(5px)',
         width: '280px',
        height: '320px'
        }}>
          <div>
            <img src={Sansevieriaplant} alt="aglaonema" 
             style={{
            width: '220px',
            height: '250px',
           marginTop: '-120px',
           objectFit: 'contain'
            }}/>
          </div>
          <div className="flex flex-col text-white gap-2">
            <p>Sansevieria plant </p>
            <p className="text-xs">
              It is a popular indoor plant admired for its striking appearance
              and low-maintenance nature.
            </p>
            <div className="flex justify-between">
              <p>Rs. 450/-</p>
              <span>
                <ShoppingBasket size={22} />
              </span>
            </div>
          </div>
        </div>

        <div className="border-2 border-white/10  p-8 flex flex-col gap-4 rounded-[40px]" 
         style={{
        background: 'rgba(102,102,102,0.3)',
        backdropFilter: 'blur(5px)',
         width: '280px',
        height: '320px'
        }}>
          <div>
            <img src={Agaveplant} alt="aglaonema" 
             style={{
            width: '220px',
            height: '235px',
           marginTop: '-120px',
           objectFit: 'contain'
            }}/>
          </div>
          <div className="flex flex-col text-white gap-2">
            <p>Agave plant </p>
            <p className="text-xs">
              The Agave plant is a genus of succulent plants known for their
              striking rosette of thick, fleshy leaves and architectural forms.
            </p>
            <div className="flex justify-between">
              <p>Rs. 359/-</p>
              <span>
                <ShoppingBasket size={22} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopSelling;
