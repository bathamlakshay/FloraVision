import desk from "../assets/desk.png";
import cactus from "../assets/cactus.png";
import { ShoppingBasket } from "lucide-react";

function TrendingPlants() {
  return (
    <div className="px-4 md:px-10 lg:px-20 py-20">
      <h2 className="text-white text-3xl md:text-4xl font-semibold text-center mb-15">
        Our Trendy plants
      </h2>

      <div className="flex flex-col gap-20 ">
        <div
          className="relative mx-auto flex items-center gap-6 cursor-pointerw-[80%] max-w-[1619px] h-[300px]
          rounded-[40px] lg:rounded-[151px] border-2 border-white/10 p-6overflow-hidden"
          style={{
            background: "rgba(102,102,102,0.3)",
            backdropFilter: "blur(5px)",
            width: "80%",
            maxWidth: "1619px",
            height: "300px",
          }}
        >
          <div className="mb-25">
            <img
              src={desk}
              alt="for your desk"
              style={{
                width: "100%",
                maxWidth: "400px",
                height: "auto",
              }}
            />
          </div>
          <div className="w-full lg:w-1/2 text-center lg:text-left text-white ">
            <h2 className="text-lg sm:text-xl font-bold mb-4">
              For Your Desks Decorations
            </h2>
            <p className="text-white text-xs mt-5">
              I recently added a beautiful desk decoration plant to my
              workspace, and it has made such a positive difference!
            </p>
            <p className="text-white mt-4 text-3xl">Rs. 599/-</p>
            <div className="flex gap-4">
              <button className="text-white border-2 border-white px-4 py-2 rounded-2xl  text-sm mt-2">
                Explore
              </button>
              <div className="mt-2 border border-white px-2 py-2 rounded-md">
                <ShoppingBasket size={22} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* 2nd */}

        <div
          className="relative mx-auto flex items-center gap-6 cursor-pointerw-[80%] max-w-[1619px] h-[300px]
          rounded-[40px] lg:rounded-[151px] border-2 border-white/10 p-10 "
          style={{
            background: "rgba(102,102,102,0.3)",
            backdropFilter: "blur(5px)",
            width: "80%",
            maxWidth: "1500px",
            height: "300px",
          }}
        >
          <div className="flex flex-col  ">
            <h2 className="text-white font-semibold text-2xl">
              For Your Desks Decorations
            </h2>
            <p className="text-white text-xs mt-5">
              The greenery adds a touch of nature and serenity to my desk,
              making it feel more inviting and calming
            </p>
            <p className="text-white mt-4 text-3xl">Rs. 399/-</p>
            <div className="flex gap-4">
              <button className="text-white border-2 border-white px-4 py-2 rounded-2xl  text-sm mt-2">
                Explore
              </button>
              <div className="mt-2 border border-white px-2 py-2 rounded-md">
                <ShoppingBasket size={22} className="text-white" />
              </div>
            </div>
          </div>

          <div className="mb-25">
            <img
              src={cactus}
              alt="for your desk "
              style={{
                width: "100%",
                maxWidth: "400px",
                height: "auto",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrendingPlants;
