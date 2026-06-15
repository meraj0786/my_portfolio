import { FaEnvelope, FaGithub, FaLinkedin, FaLocationArrow, FaPhone } from 'react-icons/fa6'
import { personalInfo } from '../data/portfolio'

export default function ContactForm () {
  return (
    <section id='contact' className='relative py-24 overflow-hidden'>
      {/* Background Glow */}
      <div className='absolute left-20 top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-[120px]' />
      <div className='absolute right-20 bottom-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]' />

      <div className='relative mx-auto max-w-7xl px-6'>
        <div className='mb-12 text-center'>
          <p className='text-emerald-500 font-mono'>
            Let's Build Something Amazing
          </p>

          <h2 className='mt-2 text-4xl md:text-5xl font-bold'>Get In Touch</h2>

          <p className='mt-4 text-slate-500 dark:text-slate-400'>
            Have a project in mind? Feel free to reach out.
          </p>
        </div>

        <div className='grid gap-8 lg:grid-cols-2'>
          {/* Left Side */}
          <div className='rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl'>
            <h3 className='mb-4 text-2xl font-semibold'>Let's Connect</h3>

            <p className='mb-8 text-slate-500 dark:text-slate-400'>
              I'm always interested in discussing new projects, freelance
              opportunities, or frontend development.
            </p>

            <div className='space-y-5'>
              <div className='flex items-center gap-4 cursor-pointer'>
                <FaEnvelope className='text-emerald-500 text-xl' />
                <a href={`mailto:${personalInfo.email}`}>
                  <span className='text-slate-900 dark:text-slate-100'>
                    {personalInfo.email}
                  </span>
                </a>
              </div>

              <div className='flex items-center gap-4'>
                <FaLinkedin className='text-cyan-500 text-xl' />
                <a
                  href={personalInfo.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <span className='text-slate-900 dark:text-slate-100'>
                    {personalInfo.linkedin}
                  </span>
                </a>
              </div>

              <div className='flex items-center gap-4'>
                <FaGithub className='text-slate-400 text-xl' />
                <a
                  href={personalInfo.github}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <span className='text-slate-900 dark:text-slate-100'>
                    {personalInfo.github}
                  </span>
                </a>
              </div>

              <div className='flex items-center gap-4'>
                <FaPhone className='text-slate-400 text-xl' />
                <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>
                  <span className='text-slate-900 dark:text-slate-100'>
                    {personalInfo.phone}
                  </span>
                </a>
              </div>

              <div className='flex items-center gap-4'>
                <FaLocationArrow className='text-slate-400 text-xl' />

                <span className='text-slate-900 dark:text-slate-100'>
                  {personalInfo.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <form className='rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl'>
            <div className='grid gap-5'>
              <input
                type='text'
                placeholder='Your Name'
                className='rounded-xl border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-emerald-500'
              />

              <input
                type='email'
                placeholder='Your Email'
                className='rounded-xl border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-emerald-500'
              />

              <input
                type='text'
                placeholder='Subject'
                className='rounded-xl border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-emerald-500'
              />

              <textarea
                rows={6}
                placeholder='Your Message'
                className='rounded-xl border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-emerald-500'
              />

              <button
                type='submit'
                className='rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 font-medium text-white transition hover:scale-105'
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
