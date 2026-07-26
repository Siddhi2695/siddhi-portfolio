import { motion } from "framer-motion";
import { BriefcaseBusiness, Calendar } from "lucide-react";


const experiences = [
  {
    company: "DevineTech Solutions",
    role: "Web Development Intern",
    duration: "April 2026 - Present",
    type: "Remote",
    description:
      "Developing responsive and user-friendly web applications using modern frontend and backend technologies. Collaborating with the development team to implement new features, optimize performance, and resolve technical issues.",
  },
  {
    company: "Kelfos India",
    role: "Software Development Intern",
    duration: "June 2026 - July 2026",
    type: "Full-Time | Offline",
    description:
      "Developed responsive websites using HTML, CSS, JavaScript, and WordPress. Customized themes, optimized website performance, and collaborated with the team for testing and deployment.",
  },
  {
    company: "CodTech IT Solutions Pvt. Ltd.",
    role: "Software Development Intern",
    duration: "October 2020 - October 2021",
    type: "Remote",
    description:
      "Developed web applications using HTML, CSS, JavaScript, and Node.js. Fixed bugs, improved application performance, and collaborated with the development team.",
  },
];


function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900">
            Experience
          </h2>

          <p className="mt-4 text-gray-600">
            My professional journey through internships and hands-on development.
          </p>
        </motion.div>



        {/* Timeline */}

        <div className="relative border-l-4 border-blue-500 ml-4">

          {experiences.map((exp, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="mb-12 ml-8"
            >

              {/* Timeline Circle */}

              <div
                className="
                  absolute
                  -left-[18px]
                  w-8
                  h-8
                  bg-blue-600
                  rounded-full
                  border-4
                  border-white
                "
              ></div>



              {/* Experience Card */}

              <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">

                <div className="flex items-center gap-3">

                  <BriefcaseBusiness
                    className="text-blue-600"
                  />

                  <h3 className="text-2xl font-semibold">
                    {exp.role}
                  </h3>

                </div>



                <h4 className="text-lg font-medium text-blue-600 mt-2">
                  {exp.company}
                </h4>



                <div className="flex flex-wrap gap-5 mt-3 text-gray-500">

                  <div className="flex items-center gap-2">

                    <Calendar size={18} />

                    {exp.duration}

                  </div>


                  <span>
                    {exp.type}
                  </span>

                </div>



                <p className="mt-5 text-gray-600 leading-7">
                  {exp.description}
                </p>


              </div>


            </motion.div>

          ))}

        </div>


      </div>
    </section>
  );
}


export default Experience;