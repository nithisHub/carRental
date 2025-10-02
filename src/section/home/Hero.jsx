import React from 'react'
import Button from '../../components/base/Button'

export default function Hero() {
  return (
    <>
    <section className='grid grid-cols-1 md:grid-cols-2 items-center justify-center md:h-screen  w-full md:bg-[url(/images/bg.jpg)] bg-[url(/images/bgR.jpg)]  px-4 '>
        <img src='/images/hero1.png' alt='CarGarage' className='md:p-8 md:order-2'/>
        <div className='flex flex-col  md:order-1'>
            <h1 className='md:text-5xl text-4xl pt-6 font-extrabold text-white'>Luxury, Sports & Economy Car Rentals-Drive Your Dream Car Today</h1>
            <p className='py-4 text-xl text-white/70'>Discover premium car rental services offering a wide selection of luxury cars, sports cars, and affordable economy vehicles. Perfect for weddings, business trips, long drives, and daily rentals – available across Sri Lanka with unbeatable rates.</p>
            <div className='flex flex-col md:flex-row  gap-4 py-6'>
                <Button label={"Browse Our Cars"} className='bg-secondary font-bold transform transition-transform duration-300 hover:scale-105'></Button>
                <Button label={"Get a Free Quote"} className='text-white font-bold border-2 border-white hover:bg-white hover:text-black'></Button>
            </div>
        </div>
    </section>
    </>
  )
}
