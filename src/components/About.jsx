import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
  FolderGit2,
  Award
} from "lucide-react";


function About() {

  const stats = [
    {
      icon: GraduationCap,
      value: "8.62",
      label: "CGPA"
    },
    {
      icon: BriefcaseBusiness,
      value: "3+",
      label: "Internships"
    },
    {
      icon: FolderGit2,
      value: "5+",
      label: "Projects"
    },
    {
      icon: Award,
      value: "6+",
      label: "Certificates"
    }
  ];


  return (

    <section
      id="about"
      className="py-24 relative"
    >

      <div className="max-w-7xl mx-auto px-6">


        {/* Section Heading */}

        <motion.div

          initial={{ opacity: 0, y: 40 }}

          whileInView={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.7 }}

          viewport={{ once: true }}

          className="text-center mb-16"

        >

          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          heading-gradient
          ">

            About Me

          </h2>


          <p className="
          mt-5
          max-w-3xl
          mx-auto
          text-[#94A3B8]
          leading-7
          ">

            Final-Year Computer Engineering student with hands-on experience
            in full-stack web development through internships. Passionate
            about building modern web applications and exploring Artificial
            Intelligence and Machine Learning.

          </p>


        </motion.div>




        <div className="
        grid
        lg:grid-cols-2
        gap-14
        items-center
        ">



          {/* About Content */}


          <motion.div

            initial={{ opacity: 0, x: -60 }}

            whileInView={{ opacity: 1, x: 0 }}

            transition={{ duration: 0.7 }}

            viewport={{ once: true }}

          >


            <h3 className="
            text-3xl
            font-bold
            text-white
            mb-6
            ">

              Who am I?

            </h3>



            <p className="
            text-[#94A3B8]
            leading-8
            ">

              I'm Siddhi Shendkar, a Computer Engineering student from Pune,
              passionate about Full Stack Development, MERN Stack, and AI/ML.
              I enjoy creating responsive, user-friendly web applications,
              solving real-world problems, and continuously learning new
              technologies.

            </p>



            <p className="
            text-[#94A3B8]
            leading-8
            mt-6
            ">

              Through internships and academic projects, I have gained
              practical experience in frontend and backend development using
              React, Node.js, Express.js, MongoDB, JavaScript, and Java.

            </p>



            <div className="
            mt-8
            flex
            gap-4
            flex-wrap
            ">

              <span className="
              px-4
              py-2
              rounded-full
              border
              border-[#8B5CF6]/40
              text-[#22D3EE]
              text-sm
              ">

                Full Stack Developer

              </span>


              <span className="
              px-4
              py-2
              rounded-full
              border
              border-[#3B82F6]/40
              text-[#3B82F6]
              text-sm
              ">

                MERN Stack

              </span>


              <span className="
              px-4
              py-2
              rounded-full
              border
              border-[#8B5CF6]/40
              text-[#8B5CF6]
              text-sm
              ">

                AI Explorer

              </span>


            </div>


          </motion.div>






          {/* Stats Cards */}


          <motion.div

            initial={{ opacity: 0, x: 60 }}

            whileInView={{ opacity: 1, x: 0 }}

            transition={{ duration: 0.7 }}

            viewport={{ once: true }}

            className="
            grid
            grid-cols-2
            gap-6
            "

          >


            {stats.map((item,index)=>{


              const Icon = item.icon;


              return (

                <motion.div

                  key={index}

                  whileHover={{
                    y:-10
                  }}

                  transition={{
                    duration:0.3
                  }}

                  className="
                  glass
                  rounded-2xl
                  p-6
                  hover:glow
                  transition-all
                  "

                >


                  <Icon

                    size={36}

                    className="
                    text-[#22D3EE]
                    mb-5
                    "

                  />



                  <h4 className="
                  text-3xl
                  font-bold
                  text-white
                  ">

                    {item.value}

                  </h4>



                  <p className="
                  mt-2
                  text-[#94A3B8]
                  ">

                    {item.label}

                  </p>


                </motion.div>

              );


            })}


          </motion.div>



        </div>


      </div>


    </section>

  );

}


export default About;