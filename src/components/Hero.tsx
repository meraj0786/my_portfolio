import { personalInfo } from '../data/portfolio'
import { btnPrimary, btnSecondary, container } from '../lib/classes'
import TypewriterHero from './TypewriterHero'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import heroImage from '../images/Hero3.png'

export default function Hero () {
  return (
    <section className='relative overflow-hidden px-0 py-16 md:py-6' id='home'>
      <div
        className='pointer-events-none absolute -left-10 -top-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl'
        aria-hidden='true'
      />
      <div
        className='pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl'
        aria-hidden='true'
      />

      <div className={`${container} relative max-w-[820px]`}>
        <p className='mb-4 font-mono text-sm text-emerald-600 dark:text-emerald-400'>
          Frontend Developer · 3+ Years Experience
        </p>
        <h1 className='mb-3 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl'>
          Hi, I&apos;m{' '}
          <span className='bg-gradient-to-br from-emerald-400 to-cyan-400 bg-clip-text text-transparent'>
            {personalInfo.name}
          </span>
        </h1>
        <p className='mb-4 text-xl text-slate-600 sm:text-2xl dark:text-slate-400'>
          {/* Animated typewriter effect for title and tech stack */}
          <TypewriterHero />
        </p>
        <p className='mb-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400'>
          {personalInfo.tagline}
        </p>

        <div className='mb-8 flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400'>
          <span>{personalInfo.location}</span>
          <span
            className='h-1.5 w-1.5 rounded-full bg-emerald-500'
            aria-hidden='true'
          />
          <span>Available for opportunities</span>
        </div>

        <div className='mb-8 flex flex-wrap gap-3'>
          <a href='#projects' className={btnPrimary}>
            View My Work
          </a>
          <a href='#contact' className={btnSecondary}>
            Get In Touch
          </a>
        </div>

        <div className='flex flex-wrap gap-6'>
          <div className='flex flex-row gap-2 items-center'>
            <FaEnvelope />
            <a
              href={personalInfo.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='border-b border-transparent text-slate-600 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400'
            >
              Email
            </a>
          </div>

          <div className='flex flex-row gap-2 items-center'>
            <FaLinkedin />
            <a
              href={personalInfo.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='border-b border-transparent text-slate-600 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400'
            >
              LinkedIn
            </a>
          </div>

          <div className='flex flex-row gap-2 items-center'>
            <FaGithub />
            <a
              href={personalInfo.github}
              target='_blank'
              rel='noopener noreferrer'
              className='border-b border-transparent text-slate-600 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400'
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
      <div className='absolute right-0 top-0 hidden lg:flex items-center justify-center w-[45%] h-full'>
        {/* Emerald Glow */}
        <div
          className='absolute w-[420px] h-[420px] rounded-full
      bg-emerald-500/20 dark:bg-emerald-400/30
      blur-[120px]'
        />

        {/* Cyan Glow */}
        <div
          className='absolute w-[380px] h-[380px] rounded-full
      bg-cyan-500/20 dark:bg-cyan-400/25
      blur-[100px] translate-x-16 translate-y-8'
        />

        {/* Outer Ring */}
        <div
          className='absolute w-[500px] h-[500px] rounded-full
      border border-slate-300/40
      dark:border-white/10'
        />

        {/* Inner Ring */}
        <div
          className='absolute w-[420px] h-[420px] rounded-full
      border border-slate-300/20
      dark:border-white/5'
        />

        {/* Hero Image */}
        <img
          src={heroImage}
          alt='Hero'
          className='relative z-10 w-[420px] h-[520px] object-cover'
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse at center, black 40%, transparent 80%)',
            maskImage:
              'radial-gradient(ellipse at center, black 40%, transparent 80%)'
          }}
        />
      </div>
    </section>
  )
}
