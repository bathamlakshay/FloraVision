import plant from "../assets/plant.png";

function Footer() {
  return (
    <div className="px-4 sm:px-8 lg:px-10">
      
      <p className="text-white text-center mb-16 sm:mb-20 text-2xl sm:text-3xl lg:text-4xl">
        ...
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">

        {/* Column 1 */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-5">
            <img src={plant} alt="plant" className="w-10 h-10" />
            <h2 className="text-white text-2xl sm:text-3xl font-bold">
              FloraVision.
            </h2>
          </div>

          <p className="text-white text-sm sm:text-base leading-relaxed">
            "From lush indoor greens to vibrant outdoor blooms, our plants are
            crafted to thrive and elevate your living environment."
          </p>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col">
          <p className="mb-6 text-lg sm:text-xl text-white font-semibold">
            Quick Links
          </p>

          <ul className="text-white flex flex-col gap-3 sm:gap-4">
            <li className="border-b border-white pb-1">Home</li>
            <li className="border-b border-white pb-1">Types Of Plants</li>
            <li className="border-b border-white pb-1">Contact</li>
            <li className="border-b border-white pb-1">Privacy</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col">
          <p className="text-white font-bold mb-6 text-lg sm:text-xl">
            For Every Update
          </p>

          <input
            type="email"
            placeholder="Enter Email"
            className="border border-white p-3 bg-transparent text-white placeholder-white outline-none w-full"
          />
        </div>

      </div>
    </div>
  );
}

export default Footer;