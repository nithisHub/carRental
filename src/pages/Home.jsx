import Hero from '../section/home/Hero'
import Offer from '../section/home/Offer'
import CarView from '../section/home/CarView'
import AutoRepair from '../section/home/AutoRepair'
import Vehicle from '../section/home/Vehicle'
import Questions from '../section/home/Questions'
import Testimoniyal from '../section/home/Testimoniyal'
import CTASection from '../section/home/CTASection'

export default function Home() {
  return (
    <div className=''>
      <Hero/>
      <Offer/>
      <CarView/>
      <AutoRepair/>
      <Vehicle/>
      <Questions/>
      <Testimoniyal/>
      <CTASection/>
    </div>
  )
}
