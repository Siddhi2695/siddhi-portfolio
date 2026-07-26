import { Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


function Footer() {
  return (
    <footer className="py-10 relative">

      <div className="max-w-7xl mx-auto px-6 text-center">


        {/* Name */}

        <h2 className="
          text-3xl
          font-bold
          heading-gradient
          mb-4
        ">
          Siddhi Shendkar
        </h2>



        {/* Description */}

        <p className="
          text-[#94A3B8]
        ">
          Full Stack Developer • MERN Stack Enthusiast • AI Learner
        </p>





        {/* Social Links */}

        <div className="
          flex
          justify-center
          gap-5
          my-8
        ">


          <a
            href="https://github.com/Siddhi2695"
            target="_blank"
            rel="noreferrer"
            className="
              glass
              p-3
              rounded-full
              text-white
              hover:text-[#22D3EE]
              hover:glow
              transition
            "
          >
            <FaGithub size={20} />
          </a>



          <a
            href="https://linkedin.com/in/siddhi-shendkar-098a246255"
            target="_blank"
            rel="noreferrer"
            className="
              glass
              p-3
              rounded-full
              text-white
              hover:text-[#3B82F6]
              hover:glow
              transition
            "
          >
            <FaLinkedin size={20} />
          </a>


        </div>





        {/* Copyright */}

        <p className="
          text-[#94A3B8]
          flex
          items-center
          justify-center
          gap-2
        ">

          Made with

          <Heart
            size={16}
            className="text-[#8B5CF6]"
          />

          by Siddhi Shendkar

        </p>




        <p className="
          text-[#64748B]
          mt-3
        ">
          © 2026 All Rights Reserved.
        </p>



      </div>

    </footer>
  );
}


export default Footer;