import React from 'react'
import CTA from '../../components/layout/CTA'

export default function CTASection() {
  return (
     <>
   <section className='px-4 w-full flex flex-col gap-6 mt-6 pt-6 justify-center items-center text-center text-white bg-[url(/images/bgCTA.jpg)]'>
    <h3 className='text-3xl pt-8'>Learn More About Us</h3>
    <p className='text-lg'>Discover our journey, values, and the expertise that drive our commitment to providing top-notch car services. Get to know us better.</p>
    <CTA label={'Meet The Team'} className=' bg-red-500/60 border-red-300 mb-16' />
   </section>
   </>
  )
}
