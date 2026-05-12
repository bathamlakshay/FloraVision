import agloma from '../assets/agloma.png'


function OurBest() {
    return (
        <div className="px-16 py-20">
            <p className="text-white text-4xl text-center font-semibold mb-15">Our Best o2</p>


      <div className='justify-center border-2 border-white rounded-full bg-white/5  backdrop-blur-1xl px-14 py-20'>
         <div className="items-center gap-10">
         <div className="flex gap-20 justify-center">
         <div className='w-[400px] h-[300px]'>
            <img src={agloma} alt="plant" />
         </div>
         <div className='text-white max-w-md'>
            <h2 className='text-2xl font-bold'>We Have Small And Best O2 Plants Collection’s</h2>
            <p>Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.</p>
            <p>Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.</p>
         </div>
         </div>

      </div>
      </div>

        </div>
    )
}

export default OurBest