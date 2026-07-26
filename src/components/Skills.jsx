import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  Wrench,
  Laptop,
} from "lucide-react";


const skillCategories = [
  {
    title: "Frontend",
    icon: <Laptop size={30} className="text-[#22D3EE]" />,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "React Native",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend",
    icon: <Server size={30} className="text-[#8B5CF6]" />,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  {
    title: "Database",
    icon: <Database size={30} className="text-[#3B82F6]" />,
    skills: [
      "MongoDB",
      "MySQL",
    ],
  },
  {
    title: "Programming",
    icon: <Code2 size={30} className="text-[#22D3EE]" />,
    skills: [
      "Java",
      "JavaScript",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: <Wrench size={30} className="text-[#8B5CF6]" />,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "WordPress",
      "Postman",
    ],
  },
];


function Skills() {
  return (
    <section
      id="skills"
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
            Technical Skills
          </h2>


          <p className="
            mt-4
            text-[#94A3B8]
          ">
            Technologies and tools I use to build modern web applications.
          </p>


        </motion.div>






        {/* Skill Cards */}

        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">


          {skillCategories.map((category, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 50,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}

              viewport={{
                once: true,
              }}

              whileHover={{
                y: -8,
              }}

              className="
                glass
                rounded-2xl
                p-6
                transition
                hover:glow
              "
            >


              {/* Icon */}

              <div className="mb-4">

                {category.icon}

              </div>





              {/* Title */}

              <h3 className="
                text-2xl
                font-semibold
                text-white
                mb-5
              ">
                {category.title}
              </h3>






              {/* Skills */}

              <div className="
                flex
                flex-wrap
                gap-3
              ">


                {category.skills.map((skill, i) => (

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
                    {skill}
                  </span>

                ))}


              </div>



            </motion.div>

          ))}


        </div>


      </div>


    </section>
  );
}


export default Skills;