import plant from '../assets/plant.png'

function Footer () {
    return(
     <div className="px-10 py-18">
      <p className="text-white text-center mb-20 text-4xl" >...</p> 

      <div className="grid grid-cols-3 gap-25">
        <div className='flex flex-col '>
          <div className="flex items-center w-10 gap-2 mb-5">
            <img src={plant} alt="plant" />
            <h2 className='text-white text-3xl font-bold'>FloraVision.</h2>
          </div>
          <div>
            <p className='text-white'>"From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment."</p>
          </div>
        </div>
        <div className='flex flex-col'>
          <p className='mb-6 text-xl text-white'>Quick Link’s</p>
          <ul className='text-white flex flex-col gap-4'>
            <li className="border-b border-white pb-1">Home</li>
            <li className="border-b border-white pb-1">Type’s Of plant’s</li>
            <li className="border-b border-white pb-1">Contact</li>
            <li className="border-b border-white pb-1">Privacy</li>
          </ul>
        </div>
        <div className='flex-col'>
         <p className='text-white font-bold mb-6 text-xl'>For Every Update.</p>
         <p className='border border-2 p-3 text-white text-1xl'>Enter Email</p>
        </div>
      </div>

    </div>
    )

}

export default Footer