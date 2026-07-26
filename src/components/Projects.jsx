import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";


const projects = [
  {
    title: "EngiWorld",
    description:
      "A MERN Stack platform designed to support engineering students with authentication, profile management, academic resources, and placement preparation.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/aspatil0/EngiWorld",
  },
  {
    title: "LifeSync",
    description:
      "A smart daily routine planner that generates personalized schedules, manages tasks, tracks progress, and improves productivity.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
    ],
    github: "https://github.com/Siddhi2695",
  },
  {
    title: "BudgetFlow",
    description:
      "A personal finance tracker for managing income, expenses, savings, and budgets through an interactive dashboard.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/Siddhi2695",
  },
  {
    title: "SynergyBot",
    description:
      "An AI-powered chatbot that automates conversations and provides intelligent responses for enhanced user interaction.",
    technologies: [
      "React",
      "Node.js",
      "AI",
    ],
    github: "https://github.com/Siddhi2695/SynergyBotProject",
  },
  {
    title: "College Timetable Generator",
    description:
      "A web application that automatically generates conflict-free timetables for students and faculty.",
    technologies: [
      "JavaScript",
      "Node.js",
    ],
    github: "https://github.com/hexacoders2025-cyber/TimetableSoftware",
  },
  {
    title: "Fitness-Tracker",
    description:
      "A web-based fitness tracker that helps users monitor workouts, track daily activities, and maintain a healthy lifestyle through an intuitive interface.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/Siddhi2695/Fitness-Tracker",
  },
];


function Projects() {
  return (
    <section
      id="projects"
      className="py-24 relative"
    >

      <div className="max-w-7xl mx-auto px-6">


        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-16"
        >

          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            heading-gradient
          ">
            Featured Projects
          </h2>


          <p className="
            mt-4
            text-[#94A3B8]
            max-w-3xl
            mx-auto
          ">
            Some of my recent projects that showcase my technical skills
            and problem-solving abilities.
          </p>


        </motion.div>





        {/* Project Cards */}

        <div className="
          grid
          lg:grid-cols-2
          gap-10
        ">


          {projects.map((project, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 60,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}

              viewport={{
                once: true,
              }}

              whileHover={{
                y: -8,
              }}

              className="
                glass
                rounded-3xl
                overflow-hidden
                transition
                hover:glow
              "
            >



              {/* Project Image */}

              {/* <img
                src={project.image}
                alt={project.title}
                className="
                  w-full
                  h-60
                  object-cover
                "
              /> */}





              {/* Content */}

              <div className="p-6">


                <h3 className="
                  text-2xl
                  font-bold
                  text-white
                ">
                  {project.title}
                </h3>



                <p className="
                  mt-4
                  text-[#94A3B8]
                  leading-7
                ">
                  {project.description}
                </p>






                {/* Technologies */}


                <div className="
                  flex
                  flex-wrap
                  gap-3
                  mt-6
                ">


                  {project.technologies.map((tech, i) => (

                    <span
                      key={i}
                      className="
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        font-medium
                        bg-[#8B5CF6]/20
                        text-[#22D3EE]
                        border
                        border-white/10
                      "
                    >
                      {tech}
                    </span>

                  ))}


                </div>







                {/* Buttons */}


                <div className="
                  flex
                  gap-4
                  mt-8
                  flex-wrap
                ">


                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-5
                      py-3
                      rounded-xl
                      bg-[#0F172A]
                      text-white
                      border
                      border-white/10
                      hover:border-[#22D3EE]
                      transition
                    "
                  >

                    <FaGithub size={18} />

                    GitHub

                  </a>





                  {/* <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-5
                      py-3
                      rounded-xl
                      border
                      border-[#8B5CF6]
                      text-[#8B5CF6]
                      hover:bg-[#8B5CF6]
                      hover:text-white
                      transition
                    "
                  > */}

                    {/* <ExternalLink size={18} />

                    Live Demo

                  </a> */}



                </div>



              </div>



            </motion.div>

          ))}



        </div>



      </div>


    </section>
  );
}


export default Projects;