import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Engineering (Computer Science)",
    institute:
      "Savitribai Phule Pune University's Sinhgad Institute's Sinhgad Academy of Engineering , Pune.",
    year: "2023 - 2027",
    score: "CGPA: 8.62",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institute: "B.H.Chate Junior College of Science , Gaud-Dara (Pune).",
    year: "2022 - 2023",
    score: "73.50%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institute: "Jijamata English Medium School , Jejuri.",
    year: "2020 - 2021", // Update if needed
    score: "94.00%", // Replace with your SSC percentage
  },
];

function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              heading-gradient
            "
          >
            Education
          </h2>

          <p
            className="
              mt-4
              text-[#94A3B8]
              max-w-2xl
              mx-auto
            "
          >
            My academic journey, showcasing continuous learning and
            dedication towards building a strong foundation in technology.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="
                glass
                rounded-3xl
                p-8
                transition-all
                duration-300
                hover:glow
              "
            >
              <div className="flex gap-6">

                {/* Icon */}
                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-[#8B5CF6]/20
                    border
                    border-[#8B5CF6]/30
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <GraduationCap
                    size={30}
                    className="text-[#22D3EE]"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">

                  <h3 className="text-2xl font-bold text-white">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-[#94A3B8] leading-7">
                    {item.institute}
                  </p>

                  <div className="flex flex-wrap items-center gap-6 mt-6">

                    <div className="flex items-center gap-2 text-[#22D3EE]">
                      <Calendar size={18} />
                      <span>{item.year}</span>
                    </div>

                    <span
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-[#8B5CF6]/20
                        border
                        border-white/10
                        text-[#22D3EE]
                        text-sm
                        font-medium
                      "
                    >
                      {item.score}
                    </span>

                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;