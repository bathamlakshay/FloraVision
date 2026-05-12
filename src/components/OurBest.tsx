import agloma from '../assets/agloma.png'


function OurBest() {
    return (
        <div className="  px-16 py-18">
         
            
         <span className=''>
            <h1 className="text-white text-5xl font-bold text-center mb-20">
              Our Best o2
           </h1>
         </span>

           
            


      <div className='border-2 border-white rounded-4xl px-14 py-15 mx-auto '
      style={{
      background: 'rgba(102,102,102,0.3)',
      backdropFilter: 'blur(5px)',
      width: "70%",
      height: "320px"
      }}>
         <div className="items-center gap-10">
         <div className="flex gap-20 justify-center">
         <div className='flex justify-center items-center'>
            <img src={agloma} alt="plant"  
            style={{
              width: '70%',
              maxWidth: '500px',
              height: '500px',
              transform: 'scale(1.8) translateY(-60px)',
              objectFit: 'contain',
              marginTop: '-90px'
            }}/>
         </div>
         <div className='text-white max-w-md '>
            <h2 className='text-1xl font-bold mb-4'>We Have Small And Best O2 Plants Collection’s</h2>
            <p className='font-semibold text-xs'>Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.</p><br />
            <p className='font-semibold text-xs'>Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.</p>
         </div>
         </div>

      </div>
      </div>

        </div>
    )
}

export default OurBest