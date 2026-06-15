import { Typewriter } from "react-simple-typewriter";

export default function TypewriterHero() {
  return (
    <div className="">
      {/* Animated typewriter effect for title and tech stack */}

      <h1 className="text-3xl font-bold mb-4">
        <Typewriter
          words={[
            "Frontend Developer",
            "React Developer",
            "Full Stack Developer",
          ]}
          loop={0}
          cursor
          cursorStyle="|"
          typeSpeed={100}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </h1>

      <p className="text-xl text-slate-600 dark:text-slate-400">
        <Typewriter
          words={[
            "React • Next.js • JavaScript • TypeScript",
            "Python • Django • Flask",
            "HTML • CSS • Tailwind • Bootstrap",
          ]}
          loop={0}
          cursor
          cursorStyle="_"
          typeSpeed={60}
          deleteSpeed={30}
          delaySpeed={2000}
        />
      </p>
    </div>
  );
}