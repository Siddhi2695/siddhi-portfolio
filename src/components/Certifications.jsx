import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";


const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "GeeksforGeeks",
    year: "2026",
    link: "https://www.linkedin.com/in/siddhi-shendkar-98a246255/overlay/Certifications/755165740/treasury/?profileId=ACoAAD7cmfoBNOK6cmj29snXsvhN-bMaA8UUMag",
  },
  {
    title: "Generative AI & ChatGPT",
    issuer: "GeeksforGeeks",
    year: "2026",
    link: "https://www.linkedin.com/in/siddhi-shendkar-98a246255/overlay/Certifications/1599928649/treasury/?profileId=ACoAAD7cmfoBNOK6cmj29snXsvhN-bMaA8UUMag",
  },
  {
    title: "Java",
    issuer: "Apna College",
    year: "2025",
    link: "https://www.linkedin.com/in/siddhi-shendkar-98a246255/",
  },
  {
    title: "Web Development",
    issuer: "Apna College",
    year: "2025",
    link: "https://www.linkedin.com/in/siddhi-shendkar-98a246255/",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Simplilearn",
    year: "2026",
    link: "https://www.linkedin.com/posts/siddhi-shendkar-98a246255_artificial-intelligence-ugcPost-7475235026394267649-TwfL/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD7cmfoBNOK6cmj29snXsvhN-bMaA8UUMag",
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Simplilearn",
    year: "2026",
    link: "https://www.linkedin.com/in/siddhi-shendkar-98a246255/",
  },
  {
    title: "TCS iON Career Edge",
    issuer: "TCS iON",
    year: "2026",
    link: "https://www.linkedin.com/posts/siddhi-shendkar-98a246255_tcs-ion-career-edge-ugcPost-7451163481044787200-9Giz/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD7cmfoBNOK6cmj29snXsvhN-bMaA8UUMag",
  },
];



function Certifications() {

  return (

    <section
      id="certifications"
      className="py-24 relative"
    >


      <div className="max-w-7xl mx-auto px-6">



        {/* Heading */}


        <motion.div

          initial={{opacity:0,y:40}}

          whileInView={{opacity:1,y:0}}

          transition={{duration:0.7}}

          viewport={{once:true}}

          className="text-center mb-16"

        >


          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          heading-gradient
          ">

            Certifications

          </h2>



          <p className="
          mt-4
          text-[#94A3B8]
          ">

            Certifications that strengthened my technical and professional skills.

          </p>



        </motion.div>






        {/* Certification Cards */}


        <div className="
        grid
        md:grid-cols-2
        lg:grid-cols-3
        gap-8
        ">



          {certifications.map((certificate,index)=>(


            <motion.div


              key={index}


              initial={{
                opacity:0,
                y:50
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              transition={{
                duration:0.6,
                delay:index*0.1
              }}


              viewport={{
                once:true
              }}



              whileHover={{
                y:-10,
                scale:1.02
              }}



              className="
              glass
              rounded-2xl
              p-6
              transition-all
              duration-300
              hover:glow
              "


            >



              <Award

                size={42}

                className="
                text-[#22D3EE]
                mb-5
                "

              />



              <h3 className="
              text-xl
              font-bold
              text-white
              ">

                {certificate.title}

              </h3>




              <p className="
              text-[#94A3B8]
              mt-3
              ">

                {certificate.issuer}

              </p>





              <div className="
              flex
              justify-between
              items-center
              mt-6
              ">



                <span className="
                text-sm
                text-[#94A3B8]
                ">

                  {certificate.year}

                </span>


              <a
                href={certificate.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-[#8B5CF6]
                  hover:text-[#22D3EE]
                  transition
                "
                aria-label={`View ${certificate.title} certificate`}
              >
                <ExternalLink size={20} />
              </a>



              </div>



            </motion.div>


          ))}



        </div>



      </div>


    </section>

  );

}


export default Certifications;