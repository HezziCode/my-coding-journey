"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "What makes your fragrances last longer?",
    answer:
      "Our perfumes are crafted with a high concentration of perfume oils (typically 20-30%), classifying them as Eau de Parfum or Extrait de Parfum. This ensures a rich, deep scent that gracefully lingers for hours.",
  },
  {
    question: "How should I apply perfume for the best effect?",
    answer:
      "Apply to pulse points like the wrists, neck, and behind the ears. The warmth of these areas helps diffuse the scent. Avoid rubbing the perfume, as it can break down the delicate notes.",
  },
  {
    question: "What is the difference between your scent collections?",
    answer:
      "Each collection tells a different story. 'Mystic Woods' is deep and earthy, 'Golden Hour' is warm and radiant, and 'Ocean Breeze' is fresh and invigorating. Explore each to find the mood that suits you.",
  },
  {
    question: "Can I layer different Huzen Perfumes scents?",
    answer:
      "Absolutely. Our fragrances are designed to be layered. We recommend pairing a simple base note, like a vanilla or musk, with a more complex floral or citrus scent to create a signature aroma that is uniquely yours.",
  },
];

interface AccordionProps {
  i: number;
  expanded: number | false;
  setExpanded: (i: number | false) => void;
  question: string;
  answer: string;
}

const Accordion = ({ i, expanded, setExpanded, question, answer }: AccordionProps) => {
  const isOpen = i === expanded;

  return (
    <>
      <motion.header
        initial={false}
        onClick={() => setExpanded(isOpen ? false : i)}
        className="flex justify-between items-center cursor-pointer py-4 border-b border-gray-700"
      >
        <h3 className="text-base md:text-lg font-medium text-white">{question}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0V20M0 10H20" stroke="white" strokeWidth="2"/>
          </svg>
        </motion.div>
      </motion.header>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.section
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 },
            }}
            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <p className="pt-2 pb-4 text-xs md:text-sm text-gray-400">{answer}</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

const Faq = () => {
  const [expanded, setExpanded] = useState<number | false>(0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="py-8 md:py-12 px-4 text-white"
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-6 md:mb-10">
          Frequently Asked Questions
        </h2>
        <div>
          {faqData.map((faq, i) => (
            <Accordion key={i} i={i} expanded={expanded} setExpanded={setExpanded} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Faq;
