import { motion } from "framer-motion";


function Loader() {
  return (
    <div className="
      fixed
      inset-0
      bg-[#030712]
      flex
      items-center
      justify-center
      z-[9999]
    ">

      <div className="text-center">


        {/* Logo */}

        <motion.h1
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            text-5xl
            font-bold
            heading-gradient
          "
        >
          Siddhi
          <span className="text-[#22D3EE]">
            .
          </span>

        </motion.h1>





        {/* Loading Bar */}

        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: "180px",
          }}
          transition={{
            duration: 1.8,
          }}
          className="
            h-1
            bg-gradient-to-r
            from-[#8B5CF6]
            via-[#3B82F6]
            to-[#22D3EE]
            rounded-full
            mt-6
            mx-auto
            glow
          "
        />






        {/* Loading Text */}

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="
            text-[#94A3B8]
            mt-5
          "
        >
          Loading Portfolio...
        </motion.p>


      </div>


    </div>
  );
}


export default Loader;