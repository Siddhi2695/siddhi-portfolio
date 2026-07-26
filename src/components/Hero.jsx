import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex
        items-center
        pt-20
        relative
        overflow-hidden
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          grid
          lg:grid-cols-2
          gap-16
          items-center
        "
      >

        {/* ================= LEFT SECTION ================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          {/* Greeting */}

          <motion.h3
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="
              text-[#22D3EE]
              font-semibold
              text-lg
              mb-3
            "
          >
            👋 Hello, I'm
          </motion.h3>


          {/* Name */}

          <motion.h1
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
              text-5xl
              md:text-6xl
              font-bold
              text-white
            "
          >
            Siddhi

            <span className="heading-gradient">
              {" "}Shendkar
            </span>
          </motion.h1>


          {/* Typing Animation */}

          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "MERN Stack Developer",
              2000,
              "AI & ML Learner",
              2000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="
              text-2xl
              mt-5
              text-[#8B5CF6]
              font-semibold
            "
          />


          {/* Description */}

          <p
            className="
              mt-6
              text-[#94A3B8]
              leading-8
              text-lg
            "
          >
            Final-Year Computer Engineering student passionate about building
            modern web applications, exploring Artificial Intelligence &
            Machine Learning, and creating digital experiences that solve
            real-world problems.
          </p>


          {/* ================= BUTTONS ================= */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.8,
            }}
            className="
              flex
              gap-4
              mt-8
              flex-wrap
            "
          >

            {/* View Projects */}

            <a
              href="#projects"
              className="
                px-6
                py-3
                rounded-xl
                text-white
                font-medium
                bg-gradient-to-r
                from-[#8B5CF6]
                via-[#3B82F6]
                to-[#22D3EE]
                hover:scale-105
                transition
              "
            >
              View Projects
            </a>


            {/* Resume */}

            <a
              href="https://drive.google.com/file/d/1Rc2bkxGMo0DYvrtcz7axFmpz9Fqc_Als/view?usp=drive_link"
              download
              className="
                border
                border-[#8B5CF6]
                text-[#8B5CF6]
                px-6
                py-3
                rounded-xl
                flex
                items-center
                gap-2
                hover:bg-[#8B5CF6]
                hover:text-white
                transition
              "
            >
              <Download size={18} />

              Resume
            </a>

          </motion.div>


          {/* ================= SOCIAL ICONS ================= */}

          <div
            className="
              flex
              gap-5
              mt-10
            "
          >

            {/* GitHub */}

            <a
              href="https://github.com/Siddhi2695"
              target="_blank"
              rel="noreferrer"
              className="
                text-white
                hover:text-[#22D3EE]
                transition
              "
            >
              <FaGithub size={24} />
            </a>


            {/* LinkedIn */}

            <a
              href="https://linkedin.com/in/siddhi-shendkar-098a246255"
              target="_blank"
              rel="noreferrer"
              className="
                text-white
                hover:text-[#3B82F6]
                transition
              "
            >
              <FaLinkedin size={24} />
            </a>


            {/* Email */}

            <a
              href="mailto:shendkarsiddhi2695@gmail.com"
              className="
                text-white
                hover:text-[#8B5CF6]
                transition
              "
            >
              <Mail size={24} />
            </a>

          </div>

        </motion.div>


        {/* ================= RIGHT SECTION ================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: 60,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            flex
            justify-center
          "
        >

          {/* Main Floating Circle */}

          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              relative
              w-[400px]
              h-[400px]
              rounded-full
              p-2
              bg-gradient-to-r
              from-[#8B5CF6]
              via-[#3B82F6]
              to-[#22D3EE]
              shadow-[0_0_70px_rgba(34,211,238,0.35)]
            "
          >

            {/* Inner Glass Circle */}

            <div
              className="
                relative
                w-full
                h-full
                rounded-full
                flex
                items-center
                justify-center
                bg-[#050816]
                border
                border-[#22D3EE]/30
                overflow-hidden
              "
            >

              {/* Background Glow */}

              <div
                className="
                  absolute
                  w-64
                  h-64
                  rounded-full
                  bg-[#8B5CF6]/20
                  blur-3xl
                "
              />


              {/* ================= FLOATING CODE SYMBOLS ================= */}

              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  top-16
                  left-16
                  text-[#22D3EE]
                  text-2xl
                  font-bold
                  opacity-80
                "
              >
                &lt;/&gt;
              </motion.div>


              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -8, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  bottom-20
                  right-16
                  text-[#8B5CF6]
                  text-2xl
                  font-bold
                  opacity-80
                "
              >
                {"{ }"}
              </motion.div>


              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  top-24
                  right-20
                  text-[#3B82F6]
                  text-sm
                  font-mono
                  opacity-70
                "
              >
                01
              </motion.div>


              {/* ================= HOLOGRAPHIC LAPTOP ================= */}

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  relative
                  z-10
                  w-64
                "
              >

                {/* Laptop Screen */}

                <div
                  className="
                    relative
                    h-40
                    rounded-t-2xl
                    border-4
                    border-[#64748B]
                    bg-[#0B1120]
                    shadow-[0_0_35px_rgba(34,211,238,0.5)]
                    overflow-hidden
                  "
                >

                  {/* Screen Glow */}

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-br
                      from-[#8B5CF6]/20
                      via-[#3B82F6]/10
                      to-[#22D3EE]/20
                    "
                  />


                  {/* Code Window */}

                  <div
                    className="
                      relative
                      z-10
                      p-4
                      font-mono
                      text-xs
                      leading-6
                    "
                  >

                    <div className="flex gap-1 mb-3">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="w-2 h-2 rounded-full bg-yellow-400" />
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                    </div>


                    <p className="text-[#8B5CF6]">
                      const <span className="text-[#22D3EE]">developer</span> =
                    </p>

                    <p className="text-[#94A3B8] pl-3">
                      {"{"}
                    </p>

                    <p className="text-[#3B82F6] pl-6">
                      name:
                      <span className="text-[#22D3EE]">
                        "Siddhi Shendkar"
                      </span>
                    </p>

                    <p className="text-[#3B82F6] pl-6">
                      role:
                      <span className="text-[#22D3EE]">
                        "Full Stack Developer"
                      </span>
                    </p>

                    <p className="text-[#94A3B8] pl-3">
                      {"}"}
                    </p>

                  </div>

                </div>


                {/* Laptop Base */}

                <div
                  className="
                    relative
                    h-5
                    bg-gradient-to-r
                    from-[#475569]
                    via-[#94A3B8]
                    to-[#475569]
                    rounded-b-xl
                    shadow-lg
                  "
                />


                {/* Laptop Bottom Glow */}

                <div
                  className="
                    absolute
                    -bottom-6
                    left-1/2
                    -translate-x-1/2
                    w-52
                    h-8
                    rounded-full
                    bg-[#22D3EE]/40
                    blur-xl
                  "
                />

              </motion.div>


              {/* ================= FLOATING PARTICLES ================= */}

              <motion.div
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  top-32
                  left-10
                  w-2
                  h-2
                  rounded-full
                  bg-[#22D3EE]
                  shadow-[0_0_15px_#22D3EE]
                "
              />


              <motion.div
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  bottom-28
                  left-20
                  w-2
                  h-2
                  rounded-full
                  bg-[#8B5CF6]
                  shadow-[0_0_15px_#8B5CF6]
                "
              />

            </div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;