import React, { useState } from 'react'
import Heading from '../../components/layout/Heading'
import { FaPlus } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { MdElectricalServices,MdEmergencyShare,MdPunchClock } from "react-icons/md";
import { FaBookOpen } from "react-icons/fa6";

export default function Questions() {
  const [currentClick,updateClick]=useState(false);
  const handleClick=()=>{
    updateClick(!currentClick);
  };

  const questions=[
    {icon:<IoSettings />,ques:'What services do you offer?',ans:'We offer a wide range of services including car maintenance, oil changes, tire replacement, and full diagnostics.',color:''},
     {icon:<FaBookOpen />,ques:'How do I book a service?',ans:'You can book a service online through our website or by calling our customer service team.',color:''},
      {icon:<MdEmergencyShare />,ques:'Do you offer emergency services?',ans:'Yes, we offer emergency roadside assistance. Please call our helpline for more information.',color:''},
       {icon:<MdPunchClock />,ques:'What are your operating hours?',ans:'Our working hours are from Monday to Friday, 8:00 AM to 6:00 PM. We are closed on weekends.',color:''},
        {icon:<MdElectricalServices />,ques:'How do I pay for services?',ans:'We accept cash, credit cards, and online payments through our website or at the service center.',color:''}
  ];
  return (
    <>
      <section className='flex flex-col justify-center items-center pt-6 px-4'>
        <Heading blaceName={'Frequently Asked'} redName={'Questions'}/>
        <div className='flex flex-col md:flex-row gap-6 py-10'>
          <img src='./images/qa.png' className='md:w-1/2'/>

          <div className='md:w-1/2 flex flex-col gap-6 pt-12'>
            {questions.map((question,index)=>(
              <button key={index} onClick={handleClick} className='rounded-2xl  border-l-4 border-primary shadow-md shadow-dark/30 p-6 cursor-pointer'>
              <div className='flex justify-between items-center'>
                <div className='flex gap-6 items-center'>
                <div className='p-3 text-2xl text-white bg-red-600 rounded-xl'>{question.icon}</div>
                <h3 className='text-xl font-semiboldbold'>{question.ques}</h3>
              </div>
              <FaPlus />
              </div>
              
              {currentClick && (
                 <p className='pt-8 pb-4 text-left text-dark/80'>{question.ans}</p>
              )}
            </button>
            )
          )}
          </div>
        </div>
      </section>
    </>
  )
}
