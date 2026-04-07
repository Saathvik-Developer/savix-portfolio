import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import WindowControls from '#components/WindowControls.jsx'
import { photosLinks, gallery } from '#constants/index.js'

const Photos = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="photos" />
        <h2 className="flex-1 text-center font-bold">Photos</h2>
      </div>
      <div className="flex bg-white h-[400px]">
        <div className="sidebar">
          <h2>Library</h2>
          <ul>
            {photosLinks.slice(0, 2).map((link) => (
              <li key={link.id}>
                <img src={link.icon} alt={link.title} />
                <p>{link.title}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-5">Albums</h2>
          <ul>
            {photosLinks.slice(2).map((link) => (
              <li key={link.id}>
                <img src={link.icon} alt={link.title} />
                <p>{link.title}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="gallery flex-1 overflow-y-auto">
          <ul>
            {gallery.map((item) => (
              <li key={item.id}>
                <img src={item.img} alt={`gallery-${item.id}`} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
const PhotosWindow = WindowWrapper(Photos, 'photos')
export default PhotosWindow
