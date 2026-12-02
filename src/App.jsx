import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { AboutSection } from './components/sections/AboutSection'
import { SchoolDivisions } from './components/sections/SchoolDivisions'
import { AcademicExcellence } from './components/sections/AcademicExcellence'
import { StudentLife } from './components/sections/StudentLife'
import { CampusFacilities } from './components/sections/CampusFacilities'
import { Admissions } from './components/sections/Admissions'
import { NewsEvents } from './components/sections/NewsEvents'
import { Contact } from './components/sections/Contact'
import { HeroSection } from './components/sections/HomeSections'
import { AdminApp } from './admin/AdminApp'
import './App.css'

function PublicWebsite() {
  return (
    <div className="public-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <SchoolDivisions />
        <AcademicExcellence />
        <StudentLife />
        <CampusFacilities />
        <Admissions />
        <NewsEvents />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="*" element={<PublicWebsite />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
