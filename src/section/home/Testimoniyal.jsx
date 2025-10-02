import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { useState } from "react";
export default function Testimoniyal() {
    const testimoniyals=[
        {name:'John Doe',dec:'This service was fantastic! My car runs like new after the repair. Highly recommend!',star:4,img:'./images/u1.png'},
        {name:'Jane Smith',dec:'Great experience! The staff was professional, and the repair was done quickly and efficiently.',star:5,img:'./images/u2.png'},
        {name:'Alice Brown',dec:'Excellent service! I’ll definitely be coming back for all my car maintenance needs!',star:5,img:'./images/u3.png'},
        {name:'Nithiharan',dec:'This service was fantastic! My car runs like new after the repair. Highly recommend!',star:5,img:'./images/u4.png'}
    ];

    const [index, setIndex] = useState(0);

    const prevTestimonial = () => {
    setIndex((prev) => (prev === 0 ? testimoniyals.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setIndex((prev) => (prev === testimoniyals.length - 1 ? 0 : prev + 1));
  };
  return (
    <>
    <section className="px-4 py-6 flex flex-col justify-center items-center">
    <h3 className="font-bold text-3xl text-center">What Our Customers Say</h3>

 
     <div  className="md:w-3/5 p-8 flex flex-col gap-4 justify-center items-center text-center inset-shadow-sm inset-shadow-dark/10 rounded-xl mt-12 border-x-4 border-primary">
        <div className="aspect-square w-28 h-28"><img className="w-full h-full object-cover rounded-full" src={testimoniyals[index].img}/></div>
        <p className="italic font-bold text-xl text-dark/60 h-24">"{testimoniyals[index].dec}"</p>
        <p className="font-bold text-xl text-red-600 pt-2 md:pt-0"><FaStar /></p>
        <p className="font-bold text-xl text-primary">{testimoniyals[index].name}</p>
    </div>
   

    <div className="flex gap-6 text-5xl py-6 text-red-600 ">
        <button onClick={prevTestimonial} className="cursor-pointer hover:text-primary transform transition-transform duration-300 hover:scale-110"><FaRegArrowAltCircleLeft/></button>
        <button onClick={nextTestimonial} className="cursor-pointer hover:text-primary transform transition-transform duration-300 hover:scale-110"><FaRegArrowAltCircleRight/></button>
    </div>
    </section>
    </>
  )
}
