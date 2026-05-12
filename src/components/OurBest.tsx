import agloma from "../assets/agloma.png";

function OurBest() {
  return (
    <div className="  px-16 py-18">
      <span className="">
        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 lg:mb-20">
          Our Best o2
        </h1>
      </span>

      <div
        className="max-w-5xl mx-auto p-6 sm:p-10 rounded-3xl border border-white/30 "
        style={{
          background: "rgba(102,102,102,0.3)",
          backdropFilter: "blur(5px)",
          
        }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-8 ">
          <div className="flex gap-20 justify-center">
            <div className="w-full lg:w-1/2 flex justify-center">
              <img
                src={agloma}
                alt="plant"
                className="w-48 sm:w-64 lg:w-[380px] object-contain -mt-30"
              />
            </div>
            <div className="w-full lg:w-1/2 text-center lg:text-left text-white">
              <h2 className="text-lg sm:text-xl font-bold mb-4">
                We Have Small And Best O2 Plants Collection’s
              </h2>
              <p className="text-xs sm:text-sm text-white/80 mb-3">
                Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.
              </p>
              
              <p className="text-xs sm:text-sm text-white/80">
                Many plants can help filter out pollutants and toxins from the
                air, such as formaldehyde, benzene, and trichloroethylene. This
                makes the air cleaner and healthier to breathe.
              </p>
              <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
               <p className="border-2 rounded-2xl border-white px-5 py-1">Explore</p>
               <p>01/04</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurBest;
