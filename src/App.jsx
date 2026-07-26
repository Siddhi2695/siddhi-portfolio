import { useEffect, useState } from "react";

import Loader from "./components/Loader";
//import Background from "./components/Background";
//import ScrollProgress from "./components/ScrollProgress";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Contact from "./components/Contact";

import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";


function App() {

  const [loading, setLoading] = useState(true);



  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false);

    }, 2200);



    return () => clearTimeout(timer);

  }, []);





  if (loading) {

    return <Loader />;

  }





  return (

    <div
      className="
        relative
        overflow-x-hidden
        min-h-screen
        bg-[#030712]
        text-white
      "
    >


      {/* Cosmic Background */}

      {/* <Background /> */}




      {/* Scroll Progress */}

      {/* <ScrollProgress /> */}






      {/* Website Content */}

      <div
        className="
          relative
          z-10
        "
      >


        <Navbar />



        <main>


          <Hero />


          <About />


          <Experience />


          <Skills />


          <Projects />


          <Certifications />


          <Education />


          <Contact />


        </main>



        <Footer />


      </div>





      {/* Scroll To Top Button */}

      <ScrollToTop />



    </div>

  );

}


export default App;