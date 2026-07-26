// import { motion } from "framer-motion";

// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
// } from "lucide-react";

// import {
//   FaGithub,
//   FaLinkedin,
// } from "react-icons/fa";


// function Contact() {
//   return (
//     <section
//       id="contact"
//       className="py-24 relative"
//     >

//       <div className="max-w-7xl mx-auto px-6">

//         {/* Heading */}

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >

//           <h2 className="
//             text-4xl
//             md:text-5xl
//             font-bold
//             heading-gradient
//           ">
//             Get In Touch
//           </h2>


//           <p className="
//             mt-4
//             text-[#94A3B8]
//             max-w-2xl
//             mx-auto
//           ">
//             I'm always open to discussing new opportunities,
//             collaborations, or simply connecting with fellow developers.
//           </p>

//         </motion.div>


//         {/* Content */}

//         <div className="
//           grid
//           lg:grid-cols-2
//           gap-14
//         ">


//           {/* Contact Information */}

//           <motion.div
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             viewport={{ once: true }}
//             className="
//               glass
//               rounded-3xl
//               p-8
//             "
//           >

//             <h3 className="
//               text-3xl
//               font-bold
//               text-white
//               mb-8
//             ">
//               Contact Information
//             </h3>


//             <div className="space-y-6">

//               <div className="flex items-center gap-4">

//                 <Mail
//                   className="text-[#22D3EE]"
//                   size={22}
//                 />

//                 <span className="text-[#94A3B8]">
//                   shendkarsiddhi2695@gmail.com
//                 </span>

//               </div>

//             </div>


//           </motion.div>


//         </div>

//       </div>

//     </section>
//   );
// }


// export default Contact;















// import { motion } from "framer-motion";
// import { Mail, MapPin } from "lucide-react";
// import { FaGithub, FaLinkedin } from "react-icons/fa";

// function Contact() {
//   return (
//     <section id="contact" className="py-24 relative">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2
//             className="
//               text-4xl
//               md:text-5xl
//               font-bold
//               heading-gradient
//             "
//           >
//             Get In Touch
//           </h2>

//           <p
//             className="
//               mt-4
//               text-[#94A3B8]
//               max-w-2xl
//               mx-auto
//             "
//           >
//             Whether you're looking for a developer, have a project in mind,
//             or simply want to connect, I'd love to hear from you.
//           </p>
//         </motion.div>

//         {/* Content */}
//         <div
//           className="
//             grid
//             lg:grid-cols-2
//             gap-10
//           "
//         >
//           {/* Left Card */}
//           <motion.div
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             viewport={{ once: true }}
//             className="
//               glass
//               rounded-3xl
//               p-8
//             "
//           >
//             <h3 className="text-3xl font-bold text-white">
//               Let's Build Something Amazing 🚀
//             </h3>

//             <p className="mt-5 text-[#94A3B8] leading-8">
//               I'm currently looking for internship and full-time opportunities
//               as a Full Stack Developer. If you have an opportunity,
//               collaboration, or just want to say hello, feel free to reach out.
//             </p>

//             {/* Contact Info */}
//             <div className="mt-10 space-y-6">
//               <div className="flex items-center gap-4">
//                 <Mail className="text-[#22D3EE]" size={22} />

//                 <a
//                   href="mailto:shendkarsiddhi2695@gmail.com"
//                   className="text-[#94A3B8] hover:text-white transition"
//                 >
//                   shendkarsiddhi2695@gmail.com
//                 </a>
//               </div>

//               <div className="flex items-center gap-4">
//                 <MapPin className="text-[#22D3EE]" size={22} />

//                 <span className="text-[#94A3B8]">
//                   Pune, Maharashtra, India
//                 </span>
//               </div>
//             </div>

//             {/* Social Links */}
//             <div className="flex gap-5 mt-10">
//               <a
//                 href="https://github.com/Siddhi2695"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="
//                   w-12
//                   h-12
//                   rounded-full
//                   flex
//                   items-center
//                   justify-center
//                   bg-white/5
//                   border
//                   border-white/10
//                   hover:bg-[#8B5CF6]
//                   hover:border-[#8B5CF6]
//                   transition-all
//                   duration-300
//                 "
//               >
//                 <FaGithub size={22} className="text-white" />
//               </a>

//               <a
//                 href="https://www.linkedin.com/in/siddhi-shendkar-98a246255/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="
//                   w-12
//                   h-12
//                   rounded-full
//                   flex
//                   items-center
//                   justify-center
//                   bg-white/5
//                   border
//                   border-white/10
//                   hover:bg-[#0A66C2]
//                   hover:border-[#0A66C2]
//                   transition-all
//                   duration-300
//                 "
//               >
//                 <FaLinkedin size={22} className="text-white" />
//               </a>
//             </div>
//           </motion.div>

//           {/* Right Card */}
//           <motion.div
//             initial={{ opacity: 0, x: 60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             viewport={{ once: true }}
//             className="
//               glass
//               rounded-3xl
//               p-8
//               flex
//               items-center
//               justify-center
//               text-center
//             "
//           >
//             <div>
//               <div className="text-7xl mb-6">🌌</div>

//               <h3 className="text-3xl font-bold heading-gradient">
//                 Open to Opportunities
//               </h3>

//               <p className="mt-6 text-[#94A3B8] leading-8">
//                 Passionate about building scalable web applications with the
//                 MERN stack and continuously exploring new technologies. Always
//                 excited to learn, collaborate, and create impactful digital
//                 experiences.
//               </p>

//               <div
//                 className="
//                   mt-10
//                   inline-flex
//                   items-center
//                   gap-2
//                   px-6
//                   py-3
//                   rounded-full
//                   bg-[#8B5CF6]/20
//                   border
//                   border-[#8B5CF6]/40
//                   text-[#22D3EE]
//                   font-medium
//                 "
//               >
//                 🚀 Available for Internships & Collaborations
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;










import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold heading-gradient">
            Get In Touch
          </h2>

          <p className="mt-4 text-[#94A3B8] max-w-2xl mx-auto">
            Have an opportunity, project, or just want to connect? I'd love to
            hear from you. Let's build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-3xl font-bold text-white">
              Let's Connect 🚀
            </h3>

            <p className="mt-5 text-[#94A3B8] leading-8">
              I'm currently looking for internship and full-time opportunities
              as a Full Stack Developer. If you have an exciting project,
              collaboration, or just want to say hello, feel free to reach out.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-4">
                <Mail className="text-[#22D3EE]" size={22} />
                <a
                  href="mailto:shendkarsiddhi2695@gmail.com"
                  className="text-[#94A3B8] hover:text-white transition"
                >
                  shendkarsiddhi2695@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-[#22D3EE]" size={22} />
                <span className="text-[#94A3B8]">
                  Pune, Maharashtra, India
                </span>
              </div>

            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/Siddhi2695"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-all duration-300"
              >
                <FaGithub size={22} className="text-white" />
              </a>

              <a
                href="https://linkedin.com/in/siddhi-shendkar-098a246255"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all duration-300"
              >
                <FaLinkedin size={22} className="text-white" />
              </a>

            </div>

            {/* Quote */}
            <div className="mt-12 p-6 rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10">
              <p className="italic text-[#CBD5E1] leading-7">
                "Every great project starts with a simple conversation.
                Let's create something meaningful together."
              </p>
            </div>

          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-3xl font-bold text-white mb-8">
              Send a Message
            </h3>

            <form
              action="https://formsubmit.co/shendkarsiddhi2695@gmail.com"
              method="POST"
              className="space-y-6"
            >
              {/* FormSubmit Settings */}
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_captcha"
                value="false"
              />

              <input
                type="hidden"
                name="_template"
                value="table"
              />

              {/* <input
                type="hidden"
                name="_next"
                value="https://formsubmit.co/thanks"
              /> */}

              <input
                type="hidden"
                name="_next"
                value="http://localhost:5173"
              />

              {/* Name */}
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-400 outline-none focus:border-[#22D3EE] transition"
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-400 outline-none focus:border-[#22D3EE] transition"
              />

              {/* Subject */}
              <input
                type="text"
                name="subject"
                required
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-400 outline-none focus:border-[#22D3EE] transition"
              />

              {/* Message */}
              <textarea
                name="message"
                rows="6"
                required
                placeholder="Write your message..."
                className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-400 outline-none focus:border-[#22D3EE] transition resize-none"
              ></textarea>

              {/* Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white font-semibold hover:scale-[1.02] transition duration-300"
              >
                <Send size={20} />
                Send Message
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;