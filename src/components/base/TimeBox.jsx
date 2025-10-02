import React from 'react'

export default function TimeBox({num,text}) {
  return (
    <>
    <div className='md:h-20 md:w-20 h-16 w-16 flex flex-col justify-center items-center rounded-lg border text-white bg-white/10'>
        <h3 className='md:text-3xl text-2xl font-bold'>{num}</h3>
        <h4 className='md:text-sm text-xs'>{text}</h4>
    </div>
    </>
  )
}
