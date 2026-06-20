import Image from "next/image"
import facebook from "../../public/facebook.jpg"
import calc from "../../public/calc.png"
import tic from "../../public/tic.png"
import Button from "./button"
import { motion } from "framer-motion"

export default function Main() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  }
  const projectAnimation = {
    initial: { opacity: 0, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  }
  const imageHover = {
    whileHover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  }
  return (
    <section className="bg-gray-900 py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <motion.div {...fadeInUp} className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-green-400 text-2xl sm:text-3xl mb-4"
        >
          Project Overview
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-300 max-w-lg mb-12 sm:mb-24 leading-relaxed text-sm sm:text-base"
        >
          This project showcases my early journey into design, where I faced challenges as a beginner but managed to
          create clean and functional designs, pushing myself to learn and grow along the way.
        </motion.p>
      </motion.div>
      {[
        {
          title: "Tic Tac Toe",
          description:
            "I created a simple Tic Tac Toe game, focusing on user-friendly interface, interactive gameplay, and easy navigation. The design features clear grids and a responsive layout.",
          image: tic,
          alt: "Simple Tic Tac Toe design",
          href: "https://tic-tac-game-design.vercel.app/",
          reverse: false,
        },
        {
          title: "Calculator Design",
          description:
            "I created a simple calculator, focusing on basic operations like addition, subtraction, multiplication, and division. The design features a clean interface with clear buttons and a responsive layout.",
          image: calc,
          alt: "Simple Calculator design",
          href: "https://calculator-v1.vercel.app/",
          reverse: true,
        },
        {
          title: "Facebook Clone",
          description:
            "I created a replica of the Facebook login screen, emphasizing clean UI and Flexbox alignment. The design features input fields for email and password, a prominent login button, and a subtle hover effect.",
          image: facebook,
          alt: "Facebook clone sign up page",
          href: "https://fb-signup-page-jwzu.vercel.app/",
          reverse: false,
        },
      ].map((project, index) => (
        <motion.div
          key={index}
          {...projectAnimation}
          className={`flex flex-col ${
            project.reverse ? "md:flex-row-reverse" : "md:flex-row"
          } items-start justify-between max-w-5xl mx-auto mb-12 sm:mb-20`}
        >
          <motion.div
            initial={{ opacity: 0, x: project.reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 mb-6 md:mb-0 md:px-4"
          >
            <h2 className="text-green-400 mb-4 text-2xl sm:text-3xl font-extrabold">{project.title}</h2>
            <p className="text-gray-300 text-sm sm:text-base mb-4">{project.description}</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                title="View"
                href={project.href}
                className="custom-class w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white"
              />
            </motion.div>
          </motion.div>
          <motion.div {...imageHover} className="flex-1 mb-6 md:mb-0 md:px-4">
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.alt}
              width={435}
              height={310}
              className="rounded-lg w-full h-auto"
            />
          </motion.div>
        </motion.div>
      ))}
    </section>
  )
}

