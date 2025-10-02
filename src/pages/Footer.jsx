import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className='flex flex-col gap-4  px-4 bg-dark/80 text-white '>
      <div className='flex flex-col md:flex-row md:justify-between text-left py-4'>
         <div className='w-1/4'>
        <h3 className='text-2xl font-semibold pt-6 pb-2'>Riverside Automotive</h3>
        <p>Premium Japanese cars with trusted quality and reliability. Drive your dream with confidence.</p>
       </div>

       <div >
        <h3 className='text-2xl font-semibold pt-6 pb-2'>Primary pages</h3>
        <div className='flex flex-col gap-2'>
            <a>Home</a>
            <a>About</a>
            <a>Services</a>
            <a>Contact</a>
        </div>
       </div>

       <div>
        <h3 className='text-2xl font-semibold pt-6 pb-2'>Other pages</h3>
        <div className='flex flex-col gap-2'>
        <a>Privacy Policy</a>
        <a>Terms & Conditions</a>
        </div>
        
       </div>

       <div>
        <h3 className='text-2xl font-semibold pt-6 pb-2'>Contact</h3>
        <div className='flex flex-col gap-2'>
            <div>Colombo, Sri Lanka</div>
            <div>+94 77 123 4567</div>
            <div>info@riversidecars.com</div>
        </div>
       </div>
      </div>

       <div className='border-t-1 border-white pt-2'></div>
       <div className='flex justify-center items-center text-sm pb-2 text-white/50'>© 2025 Riverside Automotive. All rights reserved.</div>
    </footer>
    </>
  )
}
