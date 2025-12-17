import React, { useRef } from 'react'
import { dockApps } from '#constants/index.js'
import { Tooltip } from 'react-tooltip'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useWindows } from '#store/window.js'

const Dock = () => {
  const { openWindow, closeWindow, windows } = useWindows()
  const dockRef = useRef(null)

  useGSAP(() => {
    const dock = dockRef.current
    if (!dock) return

    const icons = dock.querySelectorAll('.dock-icon')
    const animateIcons = (mouseX) => {
      const { left } = dock.getBoundingClientRect()
      icons.forEach((icon) => {
        const { left: iconLeft, width: w } = icon.getBoundingClientRect()
        const center = iconLeft - left + w / 2
        const distance = Math.abs(mouseX - center)
        const intensity = Math.exp(-(distance ** 2.5) / 20000)
        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: 'power1.out',
        })
      })
    }
    const handleMouseMove = (e) => {
      const { left } = dock.getBoundingClientRect()
      animateIcons(e.clientX - left)
    }
    const ResetIcons = () => icons.forEach((icon) => gsap.to(icon, {
      scale: 1,
      y: 0,
      duration: 0.3,
      ease: 'power1.out',
    }))
    dock.addEventListener('mousemove', handleMouseMove)
    dock.addEventListener('mouseleave', ResetIcons)
    return () => {
      dock.removeEventListener('mousemove', handleMouseMove)
      dock.removeEventListener('mouseleave', ResetIcons)
    }

  }, [])
  const toggle = (app) => {
    if (!app.canOpen) return
    const window = windows[app.id]
    if (window.isOpen) {
      closeWindow(app.id)
    } else {
      openWindow(app.id)
    }
    console.log(windows)

  }
  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {
          dockApps.map(({ id, name, canOpen, icon }) => (
            <div key={id} className="relative flex justify-center">
              <button type="button" className="dock-icon" aria-label={name} data-tooltip-id="dock-tootltip"
                      data-tooltip-content={name} data-tooltip-delay-show={150} disabled={!canOpen}
                      onClick={() => toggle({ id, canOpen })}>
                <img src={`/images/${icon}`}
                     alt={name}
                     loading="lazy"
                     className={canOpen ? '' : 'opacity-50'}
                />
              </button>
            </div>
          ))
        }
        <Tooltip id="dock-tootltip" place="top" className="tooltip" />
      </div>
    </section>
  )
}
export default Dock
