import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import WindowControls from '#components/WindowControls.jsx'
import { useWindows } from '#store/window.js'

const ImgFile = () => {
  const { windows } = useWindows()
  const data = windows.imgfile.data

  if (!data) return null

  return (
    <>
      <div id="window-header">
        <WindowControls target="imgfile" />
        <p className="flex-1 text-center truncate px-5">{data.name}</p>
      </div>
      <div className="preview">
        <img src={data.imageUrl} alt={data.name} />
      </div>
    </>
  )
}

const ImgFileWindow = WindowWrapper(ImgFile, 'imgfile')
export default ImgFileWindow
