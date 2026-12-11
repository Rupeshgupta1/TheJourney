import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { technologies, stats } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import Counter from "./ui/Counter";

const frontendNames = [
  "HTML 5",
  "CSS 3",
  "JavaScript",
  "TypeScript",
  "React JS",
  "Tailwind CSS",
  "Three JS",
  "figma",
];

const techGroups = [
  {
    label: "Frontend and UI",
    items: technologies.filter((t) => frontendNames.includes(t.name)),
  },
  {
    label: "Backend basics and tools",
    items: technologies.filter((t) => !frontendNames.includes(t.name)),
  },
];

const Stats = () => (
  <motion.dl
    variants={fadeIn("up", "tween", 0.2, 0.8)}
    className='mt-10 grid max-w-2xl grid-cols-2 gap-4'
  >
    {stats.map(({ value, suffix, label }) => (
      <div
        key={label}
        className='rounded-2xl border border-line bg-tertiary/70 p-5 transition-colors hover:border-accent/50'
      >
        <dt className='sr-only'>{label}</dt>
        <dd className='gradient-text w-fit text-[34px] font-black leading-none sm:text-[40px]'>
          <Counter value={value} suffix={suffix} />
        </dd>
        <p aria-hidden='true' className='mt-2 text-[13px] font-medium text-secondary'>
          {label}
        </p>
      </div>
    ))}
  </motion.dl>
);

const TechStack = () => (
  <motion.div
    variants={fadeIn("up", "tween", 0.3, 0.8)}
    className='mt-14 flex max-w-3xl flex-col gap-8'
  >
    {techGroups.map(({ label, items }) => (
      <div key={label}>
        <p className='mb-3 text-[13px] font-semibold uppercase tracking-wider text-secondary'>
          {label}
        </p>
        <ul className='flex flex-wrap gap-3'>
          {items.map(({ name, icon }) => (
            <li
              key={name}
              className='flex items-center gap-2.5 rounded-2xl border border-line bg-tertiary/70 px-4 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-accent/50'
            >
              <img src={icon} alt='' className='h-6 w-6 object-contain' />
              {name}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </motion.div>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm a frontend developer who designs and builds responsive,
        user-friendly interfaces with React, TypeScript and Tailwind CSS. I'm a
        quick learner and I like working closely with teams and clients to turn
        real-world problems into clean, scalable products.
      </motion.p>

      <Stats />

      <TechStack />
    </>
  );
};

export default SectionWrapper(About, "about");
