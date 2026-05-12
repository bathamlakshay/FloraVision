import shally from "../assets/shally.png";
import lally from "../assets/lally.jpg";
import carol from "../assets/cural.png";

function CustomerReviews() {
  return (
    <div className="px-4 sm:px-8 lg:px-16 py-16">
      <h1 className="text-white text-3xl sm:text-4xl text-center font-semibold mb-10">
        Customer Review
      </h1>

      <div className="flex justify-center">
        <div className="grid grid-cols-grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div
            className="bg-white/5  rounded-4xl p-6 flex flex-col gap-6 w-80  mt-10 text-white"
            style={{
              background: "rgba(102,102,102,0.3)",
              backdropFilter: "blur(5px)",
            }}
          >
            <div className="flex  gap-3 items-center">
              <span className="w-8 h-8 block rounded-full overflow-hidden">
                <img
                  src={shally}
                  alt="shally"
                  className="w-full h-full object-cover"
                />
              </span>
              <div className="flex flex-col font-semibold">
                <p>Shelly Russel</p>
                {/*  */}
              </div>
            </div>
            <div className=" text-white text-xs">
              <p>
                Just got my hands on some absolutely awesome plants, and I
                couldn’t be happier!
              </p>
            </div>
          </div>

          <div
            className="bg-white/5   rounded-4xl p-6 flex flex-col gap-6 w-80  mt-10 text-white"
            style={{
              background: "rgba(102,102,102,0.3)",
              backdropFilter: "blur(5px)",
            }}
          >
            <div className="flex gap-3 items-center">
              <span className="w-7 h-7 block rounded-full overflow-hidden">
                <img
                  src={lally}
                  alt="lally"
                  className="w-full h-full object-cover"
                />
              </span>
              <div className="flex flex-col font-semibold">
                <p>Lula Rolfson</p>
                {/*  */}
              </div>
            </div>
            <div className="text-xs text-white">
              <p>
                Each one has its own unique charm and personality, and they’ve
                already started brightening up my space. The vibrant colors and
                fresh greenery make such a huge difference in my home.
              </p>
            </div>
          </div>

          <div
            className="bg-white/5   rounded-4xl p-6 flex flex-col gap-6 w-80  mt-10 text-white"
            style={{
              background: "rgba(102,102,102,0.3)",
              backdropFilter: "blur(5px)",
            }}
          >
            <div className="flex gap-3 items-center">
              <span className="w-7 h-7 block rounded-full overflow-hidden">
                <img
                  src={carol}
                  alt="carol"
                  className="w-full h-full object-cover"
                />
              </span>
              <div className="flex flex-col">
                <p>Carol Huels</p>
                {/*  */}
              </div>
            </div>
            <div className="text-xs text-white">
              <p>
                It's like bringing a little piece of nature indoors. Definitely
                worth the investment—my plant collection has never looked
                better!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerReviews;
