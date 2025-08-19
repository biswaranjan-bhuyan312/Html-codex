import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home" 
import PremiumTemplate from "./pages/PremiumTemplates"
import FreeTemplates from "./pages/FreeTemplates"
import TemplateLicense from "./pages/TemplateLicense"
import RemoveCredit from "./pages/RemoveCredit"
import ContactUs from "./pages/ContactUs"
import AboutUs from "./pages/AboutUs"
import PrivacyPolicy from "./pages/PrivacyPolicy"
import TermsAndCondition from "./pages/TermsAndCondition"
import TemplatePopular from "./pages/TemplatePopular"
import TemplatePremium from "./pages/TemplatePremium"
import TemplateLast from "./pages/TemplateLast"
import TemplateFree from "./pages/TemplateFree"




function App() {
  
  return (
    <>
      <BrowserRouter>
        <Navbar />
            <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/free-template" element={<FreeTemplates/>}/>
              <Route path="/premium-templates" element={<PremiumTemplate/>}/>
              <Route path="/template-license" element={<TemplateLicense/>}/>
              <Route path="/remove-credit" element={<RemoveCredit/>}/>
              <Route path="/contact-us" element={<ContactUs/>}/>
              <Route path="/about-us" element={<AboutUs/>}/>
              <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
              <Route path="/terms-and-condition" element={<TermsAndCondition/>}/>
              <Route path="/template-popular/:id" element={<TemplatePopular />} />
              <Route path="/template-premium/:id" element={<TemplatePremium />} />
              <Route path="/template-last/:id" element={<TemplateLast />} />
              <Route path="/template-free/:id" element={<TemplateFree />} />
            </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
