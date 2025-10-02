import React from 'react'
import Heading from '../../components/layout/Heading'
import Button from '../../components/base/Button';

export default function Vehicle() {
    const cars=[
        { name:'2022 Honda Civic',dec:'A modern and sleek sedan offering comfort and fuel efficiency.',prize:'25,000',img:'./images/carP.jpg'},
        { name:'2021 Tesla Model 3',dec:'A futuristic electric car with top-of-the-line features sample sample sample.',prize:'35,000',img:'./images/carQ.jpg'},
        { name:'2022 Tesla Model 4',dec:'A futuristic electric car with top-of-the-line features sample sample sample .',prize:'35,000',img:'./images/carR.jpg'},
        { name:'2022 Honda Civic',dec:'A modern and sleek sedan offering comfort and fuel efficiency.',prize:'25,000',img:'./images/carS.jpg'},
    ];
  return (
   <>
   <section className='flex flex-col justify-center items-center px-4'>
    <Heading blaceName={'Featured'} redName={'vehicle'}/>
    <div className='flex flex-col md:flex-row gap-4 py-16 w-full'>
        <div className='md:w-1/3  rounded-xl aspect-auto '>
            <img className='object-cover h-full w-full rounded-xl' src='./images/carZ.jpg'/>
        </div>

       <div className='md:w-2/3 flex flex-col justify-center items-center'>
         <div className=' grid md:grid-cols-2 grid-cols-1 gap-4 md:pl-4 justify-center items-center'>
            {cars.map((car,index)=>(
            <div key={index} className=' rounded-xl text-left shadow-md shadow-dark/20'>
                <div className='w-full  aspect-[3/2] rounded-xl'><img src={car.img} className='w-full h-full object-cover rounded-t-xl'/></div>
                <h3 className='text-xl text-dark pt-10 px-4'>{car.name}</h3>
                <p className='text-lg text-dark/50 py-4 px-4'>{car.dec}</p>
                <div className='flex justify-between items-center px-4 pb-4 '>
                   <p className='text-3xl font-bold text-dark'>${car.prize}</p> 
                   <button className='p-2 bg-primary text-lg font-bold text-white rounded-xl'>Buy Product</button>
                </div>
            </div>
            ))}
        </div>
        <Button label={'See All Vehicle' } className='bg-primary text-white font-bold mt-6'/>
    
       </div>
    </div>
   </section>
   </>
  )
}

