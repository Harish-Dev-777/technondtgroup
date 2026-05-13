import Hero from "../components/home/Hero"
import OurClients from  "../components/home/OurClients"
import ServiceList from "../components/home/ServiceList"
import AboutUs from "../components/home/AboutUs"
import PortfolioList from "../components/home/PortfolioList"
import Gallary from "../components/home/Gallary"
import Faq from "../components/home/Faq"
import ContactForm from "../components/home/ContactForm"
import Container from "../components/ui/Container"

const Home = () => {
  return (
    <main className="pt-32 pb-20">
      <Hero/>
      <Container>
        <OurClients/>
        <ServiceList/>
        <PortfolioList/>
        <AboutUs/>
        <Gallary/>
        <Faq/>
        <ContactForm/>
      </Container>
    </main>
  )
}

export default Home