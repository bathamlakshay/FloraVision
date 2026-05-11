function CustomerReviews() {
    return (
    <div className="px-16 py-20">
        <h1 className="text-white text-4xl text-center font-semibold mb-8">Customer Review</h1>

   <div className="flex justify-center">
    <div className="grid grid-cols-3 gap-4 ">
     <div className="bg-white/5  backdrop-blur-md rounded-md p-6 flex flex-col gap-2 w-80  mt-10 text-white">
          <div className="flex gap-2">
            <span>lak</span>
            <div className="flex flex-col">
              <p>Shelly Russel</p>
              {/*  */}
            </div>
          </div>
          <div className="text-sm text-white">
            <p>
              Just got my hands on some absolutely awesome plants, and I couldn’t be happier!
            </p>
          </div>
        </div>

        <div className="bg-white/5  backdrop-blur-md rounded-md p-6 flex flex-col gap-2 w-80  mt-10 text-white">
          <div className="flex gap-2">
            <span>lak</span>
            <div className="flex flex-col">
              <p>Lula Rolfson</p>
              {/*  */}
            </div>
          </div>
          <div className="text-sm text-white">
            <p>
              Each one has its own unique charm and personality, and they’ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.
            </p>
          </div>
        </div>

        <div className="bg-white/5  backdrop-blur-md rounded-md p-6 flex flex-col gap-2 w-80  mt-10 text-white">
          <div className="flex gap-2">
            <span>lak</span>
            <div className="flex flex-col">
              <p>Carol Huels</p>
              {/*  */}
            </div>
          </div>
          <div className="text-sm text-white">
            <p>
              It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!
            </p>
          </div>
        </div>

   </div>
   </div>

    </div>
    )
}

export default CustomerReviews