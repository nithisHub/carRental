import Heading from '../../components/layout/Heading'
import Button from '../../components/base/Button'
import { FaSearchengin,FaMapLocationDot,FaCarBattery }  from "react-icons/fa6";
import { FaCommentDollar,FaSearchLocation,FaBlackberry,FaCarAlt } from "react-icons/fa";
import { MdBluetoothDrive } from "react-icons/md";
import { SiThemodelsresource,SiBasicattentiontoken } from "react-icons/si";
import { GrHostMaintenance } from "react-icons/gr";
import { GiSuspensionBridge,GiCarWheel } from "react-icons/gi";
import { useState } from 'react';



export default function AutoRepair() {
    const cardsA=[
        {id:1,icon:<FaSearchLocation />,name:'Browse Our Inventory',dec:'Explore a wide range of Japanese and European cars available for sale.',color:'[#2b7fff]'},
         {id:2,icon:<SiBasicattentiontoken />,name:'Check Vehicle Details',dec:'View complete specifications, features, and mileage history of each car.',color:'[#e60076]'},
          {id:3,icon:<SiThemodelsresource />,name:'Compare Models',dec:'Easily compare different makes and models to find your perfect match.',color:'[#009689]'},
           {id:4,icon:<MdBluetoothDrive />,name:'Book a Test Drive',dec:'Experience your chosen vehicle first-hand by scheduling a test drive.',color:'[#f0b100]'},
            {id:5,icon:<FaCommentDollar />,name:'Flexible Financing',dec:'Choose from leasing, loan, or installment plans tailored to your budget.',color:'[#c6005c]'},
             {id:6,icon:<FaMapLocationDot />,name:'Purchase & Delivery',dec:'Complete your purchase securely and get your car delivered hassle-free.',color:'[#62748e]'},
    ];
    const cardsB=[
        {id:1,icon:<GrHostMaintenance />,name:'Routine Maintenance',dec:'From oil changes to filter replacements, keep your car running smoothly.',color:'[#2b7fff]'},
         {id:2,icon:<FaCarBattery />,name:'Battery & Electrical',dec:'Full battery check, replacement, and electrical diagnostics.',color:'[#e60076]'},
          {id:3,icon:<GiSuspensionBridge />,name:'Brake & Suspension',dec:'Professional brake pad replacement and suspension adjustments for safety.',color:'[#009689]'},
           {id:4,icon:<GiCarWheel />,name:'Tires & Wheel Alignment',dec:'Tire rotation, balancing, and wheel alignment to extend tire life.',color:'[#f0b100]'},
            {id:5,icon:<FaBlackberry />,name:'AC & Cooling System',dec:'Air conditioning service, gas refills, and radiator inspections.',color:'[#c6005c]'},
             {id:6,icon:<FaCarAlt />,name:'Full Car Inspection',dec:'Comprehensive multi-point inspection before long trips or resale.',color:'[#62748e]'},
    ];

    const [currentButtonA,updateButtonA]=useState(true);
    const handleClickA=()=>{
        updateButtonA(true);
        updateButtonB(false);
    }

    const [currentButtonB,updateButtonB]=useState(false);
    const handleClickB=()=>{
        updateButtonB(true);
         updateButtonA(false);
    }
  return (
    <>
    <section className='flex flex-col justify-center items-center py-12 px-4'>  
        <Heading blaceName={'Discover the Best'} redName={'Auto Repair'}/>
        <div className='py-12 flex'>
            <Button onClick={handleClickA} label={'Car Sales Details'} className='bg-primary border border-primary text-white  rounded-r-none'/>
            <Button onClick={handleClickB} label={'Car Services Details' } className='text-primary border border-primary  rounded-l-none hover:bg-primary/10'/>
        </div>

         {currentButtonA && (
            <div className='grid grid-cols-1 gap-4 md:grid-cols-3 '>
                {cardsA.map(card=>
                <div key={card.id} className='p-6 flex gap-4 flex-col justify-center items-center text-center shadow-xl shadow-dark/20 rounded-2xl border-t-4 relative my-3'>
                    <div className='bg-red-200 p-4 text-4xl rounded-2xl mt-6' >{card.icon}</div>
                    <h3 className='text-2xl font-bold text-dark/80'>{card.name}</h3>
                    <p className='text-dark/70 '>{card.dec}</p>
                    <div className='h-12 w-12 rounded-full bg-red-700 flex justify-center items-center font-bold text-white text-xl absolute -top-6'>{card.id}</div>
                </div>
                )}
            </div>
         )}

            {currentButtonB && ( 
             <div className='grid grid-cols-1 gap-4 md:grid-cols-3 '>
                {cardsB.map(card=>
                <div key={card.id} className='p-6 flex gap-4 flex-col justify-center items-center text-center shadow-xl shadow-dark/20 rounded-2xl border-t-4 relative my-3'>
                    <div className='bg-red-200 p-4 text-4xl rounded-2xl mt-6' >{card.icon}</div>
                    <h3 className='text-2xl font-bold text-dark/80'>{card.name}</h3>
                    <p className='text-dark/70 '>{card.dec}</p>
                    <div className='h-12 w-12 rounded-full bg-red-700 flex justify-center items-center font-bold text-white text-xl absolute -top-6'>{card.id}</div>
                </div>
                )}
            </div>)}
    </section>
    </>
  )
}
