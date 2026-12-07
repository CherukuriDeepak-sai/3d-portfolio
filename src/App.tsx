import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Conversation } from "./components/Conversation";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Learning } from "./components/Learning";
import { LetterPortal } from "./components/LetterPortal";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Toolkit } from "./components/Toolkit";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 bottom-0 z-50 h-1 origin-left bg-accent" />;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <LetterPortal />
        <Projects />
        <Journey />
        <Learning />
        <Toolkit />
        <Conversation />
      </main>
      <ScrollProgress />
    </MotionConfig>
  );
}
