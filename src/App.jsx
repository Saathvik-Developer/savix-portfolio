import React from 'react'
import Navbar from "#components/Navbar.jsx";
import Welcome from '#components/Welcome.jsx'
import Dock from '#components/Dock.jsx'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { TerminalWindow, SafariWindow, FinderWindow, PhotosWindow, ContactWindow, ResumeWindow, TxtFileWindow, ImgFileWindow } from '#windows'


gsap.registerPlugin(Draggable)
const App = () => {
    return (
        <main>
            <Navbar />
          <Welcome />
          <Dock />

          <FinderWindow />
          <TerminalWindow />
          <SafariWindow />
          <PhotosWindow />
          <ContactWindow />
          <ResumeWindow />
          <TxtFileWindow />
          <ImgFileWindow />
        </main>
    )
}
export default App
