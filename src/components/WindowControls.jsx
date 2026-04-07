import React from 'react'
import { useWindows } from '#store/window.js'

const WindowControls = ({ target }) => {
  const { closeWindow } = useWindows()
  return (
    <div id="window-controls">
      <div className="close" onClick={() => closeWindow(target)} />
      <div className="minimize" />
      <div className="maximize" />
    </div>
  )
}
export default WindowControls
