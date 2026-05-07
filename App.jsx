import { useState } from 'react'
import Home from './src/screens/Home'
import AboutUs from './src/screens/AboutUs'
import ContactUs from './src/screens/ContactUs'
import Careers from './src/screens/Careers'
import Navigation from './src/components/Navigation'
import Footer from './src/components/Footer'


function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home />
      case 'about':
        return <AboutUs />
      case 'contact':
        return <ContactUs />
      case 'careers':
        return <Careers />
      default:
        return <Home />
    }
  }

  return (
    <div>
      <Navigation setCurrentPage={setCurrentPage} currentPage={currentPage} />
      {renderPage()}
      <Footer />
    </div>
  )
}

export default App