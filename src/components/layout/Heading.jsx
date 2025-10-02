import React from 'react'

export default function Heading({blaceName,redName}) {
  return (
    <>
    <h2 className='text-3xl font-bold text-dark'>{blaceName}<span className='text-primary pl-2'>{redName}</span>
    <div className='flex flex-col justify-center items-center text-center gap-1 pt-2'>
        <div className='border-3 w-1/2 border-dark'></div>
        <div className='border-3 w-1/4 border-primary'></div>
    </div>
    </h2>
    
    </>
  )
}
