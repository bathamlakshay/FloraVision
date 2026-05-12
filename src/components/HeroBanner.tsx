import { Play } from "lucide-react";
import agloma from "../assets/agloma.png";
import Image from "../assets/Image.png";

function HeroBanner() {
  return (
    <div className="relative flex flex-col lg:flex-row justify-between px-6 md:px-10 pt-30 gap-20">
      <div className="flex-col gap-5 w-full max-w-lg z-10 ">
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-2">
          Earth’s Exhale
        </h1>
        <p className="text-white">
          "Earth Exhale" symbolizes the purity and vitality of the Earth's
          natural environment and its essential role in sustaining life.
        </p>

        <div className="flex items-center gap-5 mt-3">
          <button className="text-white border-2 border-white px-8 py-3 rounded-full  text-sm">
            Buy Now
          </button>

          <button className="text-white flex gap-2 items-center ">
            <div className="mt-1 border border-white px-4 py-4 rounded-2xl">
              <Play size={18} />
            </div>
            <span style={{ fontFamily: "Indie Flower", fontSize: "24px" }}>
              Live Demo...
            </span>
          </button>
        </div>

        <div className="bg-white/5  backdrop-blur-2xl rounded-2xl p-6 flex flex-col gap-3 w-full max-w-[300px]  border border-white mt-10 text-white">
          <div className="flex gap-4">
            <span className="w-8 h-8 block rounded-full overflow-hidden">
              <img src={Image} alt="image" />
            </span>
            <div className="flex flex-col text-xs">
              <p>Ronnie Hamill</p>
              {/*  */}
            </div>
          </div>
          <div className="text-sm text-white">
            <p className="text-xs">
              I can't express how thrilled I am with my new natural plants! They
              bring such a fresh and vibrant energy to my live.
            </p>
          </div>
        </div>
      </div>

      <div
        className="border-2 border-white/10 p-8 flex flex-col gap-1
      rounded-[40px] w-full max-w-[300px] min-h-[320px]"
        style={{
          background: "rgba(102,102,102,0.3)",
          backdropFilter: "blur(5px)"
        }}
      >
        <div className="flex justify-center">
          <img
            src={agloma}
            alt="plant"
            style={{
              width: "100%",
              maxWidth: '240px',
              height: '230px',
              transform: 'translateY(-80px)',
            }}
          />
        </div>
        <div className="">
          <p className="text-xs text-white">indoor plant</p>
          <h1 className="text-white font-normal text-3xl ">aglomea plant</h1>
          <button className="text-white border-2 border-white px-4 py-2 rounded-2xl  text-sm mt-2">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;
