import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import WindowControls from '#components/WindowControls.jsx'
import { socials } from '#constants/index.js'

const Contact = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>
      <div className="p-8">
        <h3 className="mb-5 text-center">Let's connect!</h3>
        <ul className="flex flex-wrap justify-center gap-5">
          {socials.map((social) => (
            <li key={social.id} style={{ backgroundColor: social.bg }}>
              <a href={social.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3">
                <img src={social.icon} alt={social.text} className="w-8 h-8" />
                <p>{social.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
const ContactWindow = WindowWrapper(Contact, 'contact')
export default ContactWindow
