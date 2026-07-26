import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";


const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];


function Navbar() {

  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");



  useEffect(() => {

    const handleScroll = () => {

      const sections = document.querySelectorAll("section");


      sections.forEach((section) => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");


        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActiveSection(id);
        }

      });

    };



    window.addEventListener(
      "scroll",
      handleScroll
    );


    handleScroll();



    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };


  }, []);




  return (

    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        glass
        backdrop-blur-xl
        z-50
      "
    >


      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          h-16
          flex
          items-center
          justify-between
        "
      >



        {/* Logo */}


        <h1
          className="
            text-2xl
            font-bold
            heading-gradient
          "
        >
          Siddhi
          <span className="text-[#22D3EE]">
            .
          </span>

        </h1>





        {/* Desktop Menu */}


        <div
          className="
            hidden
            lg:flex
            items-center
            gap-7
          "
        >


          {navLinks.map((item) => (

            <a
              key={item.name}
              href={item.href}
              className={`
                transition
                font-medium

                ${
                  activeSection === item.href.substring(1)
                    ? "text-[#22D3EE]"
                    : "text-[#94A3B8] hover:text-[#8B5CF6]"
                }
              `}
            >
              {item.name}
            </a>

          ))}




          {/* Resume Button */}


          <a
            href="/resume.pdf"
            download
            className="
              px-5
              py-2
              rounded-lg
              text-white
              bg-gradient-to-r
              from-[#8B5CF6]
              to-[#3B82F6]
              hover:glow
              transition
            "
          >
            Resume
          </a>



        </div>






        {/* Mobile Menu Button */}


        <button
          className="
            lg:hidden
            text-white
          "
          onClick={() => setOpen(!open)}
        >

          {
            open
              ? <X size={28} />
              : <Menu size={28} />
          }

        </button>



      </div>






      {/* Mobile Dropdown */}


      {open && (

        <div
          className="
            lg:hidden
            glass
            border-t
            border-white/10
          "
        >


          {navLinks.map((item) => (

            <a
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`
                block
                px-6
                py-4
                transition

                ${
                  activeSection === item.href.substring(1)
                    ? "text-[#22D3EE] font-semibold"
                    : "text-[#94A3B8] hover:text-[#8B5CF6]"
                }
              `}
            >

              {item.name}

            </a>

          ))}


        </div>

      )}



    </nav>

  );

}


export default Navbar;