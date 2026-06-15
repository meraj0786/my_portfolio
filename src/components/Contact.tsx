import { section, sectionAlt } from '../lib/classes'
import ContactForm from './ContactForm'


export default function Contact () {
  return (
    <section className={`${section} ${sectionAlt}`} id='contact'>
      <ContactForm />
    </section>
  )
}
