import React from 'react'
import Label1 from '../../components/base/Label1'
import TimeBox from '../../components/base/TimeBox'
import Label2 from '../../components/base/Label2'

export default function Offer() {
  return (
    <>
    <section className='px-4 pt-16  flex flex-col gap-8 md:flex-row w-full'>
        {/* 1st col */}
        <div className='border md:w-1/4 rounded-lg aspect-auto relative flex flex-col justify-center items-center'>
        <img src='./images/car1.jpg' className='w-full h-full object-cover rounded-lg'/>
            <div className='absolute top-5 flex flex-col justify-center items-center'>
            <Label1 label={"Deal of the week"}/>
            <h2 className='uppercase font-bold text-xl text-white pt-4'>best offer of this month</h2>
            <h3 className='uppercase font-semibold text-white text-md'>25% off</h3>
            </div>
        </div>
        {/* 2nd col */}
        <div className='md:w-3/4 rounded-lg shadow-sm shadow-black/50'>
            <div className='p-4 flex flex-col md:flex-row justify-between items-center bg-primary rounded-t-lg'>
                <h3 className='uppercase text-xl font-bold text-white py-4'>DEALS END IN</h3>
                <div>
                    <div className='flex gap-4'>
                        <TimeBox num={'1'} text={'Day'}/>
                        <TimeBox num={'16'} text={'Hours'}/>
                        <TimeBox num={'15'} text={'Minutes'}/>
                        <TimeBox num={'41'} text={'Secound'}/>

                    </div>
                </div>
            </div>
            <div className='flex flex-col gap-6 justify-center items-center md:flex-row p-4'>
                <div className='md:w-1/2'>
                <Label1 label={'This Week’s Import Special'} className='mt-8 mb-4 w-4/5 md:1/2'/>
                    <p className='font-bold md:text-5xl text-4xl'>Save Big on Japanese Imports</p>
                    <p className='md:text-lg text-md text-black/50 py-6'>Hand-picked, MOT-ready, and nationwide delivery. Drive the car you love without the hassle.</p>
                </div>
                <div className='md:w-1/2  flex flex-col justify-center items-center relative'>
                    <img src='./images/car2.jpg'/>
                    <Label2 label={'Only 7 Left'} className=' bg-red-600 text-sm  absolute top-0 right-5 transform -translate-y-3'/>
                </div>
            </div>
        </div>

    </section>
    </>
  )
}
