import React, { useState } from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import WindowControls from '#components/WindowControls.jsx'
import { locations } from '#constants/index.js'
import { useWindows } from '#store/window.js'

const Finder = () => {
  const [history, setHistory] = useState([locations.work])
  const activeLocation = history[history.length - 1]
  const rootLocation = history[0]
  const { openWindow } = useWindows()

  const handleSidebarClick = (loc) => {
    setHistory([loc])
  }

  const handleBack = () => {
    if (history.length > 1) {
      setHistory(history.slice(0, -1))
    }
  }

  const handleDoubleClick = (child) => {
    if (child.kind === 'folder') {
      setHistory([...history, child])
    } else if (child.kind === 'file') {
      switch (child.fileType) {
        case 'txt':
          openWindow('txtfile', child)
          break
        case 'img':
          openWindow('imgfile', child)
          break
        case 'pdf':
          openWindow('resume', child)
          break
        case 'url':
        case 'fig':
          window.open(child.href, '_blank', 'noopener,noreferrer')
          break
        default:
          break
      }
    }
  }

  return (
    <>
      <div id="window-header" className="bg-gray-100 border-b border-gray-200">
        <WindowControls target="finder" />
        <div className="flex items-center gap-2 ml-5">
           <button 
             onClick={handleBack} 
             disabled={history.length <= 1}
             className={`p-1 rounded transition-colors ${history.length <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-200 cursor-pointer text-gray-700'}`}
           >
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
           </button>
        </div>
        <h2 className="ml-5 font-bold flex-1 text-center pr-[100px]">{activeLocation.name}</h2>
      </div>
      <div className="flex bg-white h-[500px]">
        <div className="sidebar">
          <h3>Favorites</h3>
          <ul>
            {Object.values(locations).map((loc) => (
              <li
                key={loc.id}
                className={rootLocation.id === loc.id ? 'active' : 'not-active'}
                onClick={() => handleSidebarClick(loc)}
              >
                <img src={loc.icon} alt={loc.name} className="w-4 h-4" />
                <span className="text-sm">{loc.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="content relative">
          <ul className="flex flex-wrap gap-8">
            {activeLocation.children?.map((child) => (
              <li key={child.id} onDoubleClick={() => handleDoubleClick(child)} className="relative cursor-pointer group flex flex-col items-center hover:bg-gray-100 p-2 rounded-lg transition-colors border border-transparent hover:border-gray-300">
                <img src={child.icon} alt={child.name} className="w-14 h-14 drop-shadow-md transition-transform group-hover:scale-105" />
                <p className="mt-2 text-xs font-medium text-center bg-white/50 px-1 rounded truncate max-w-full">
                  {child.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
const FinderWindow = WindowWrapper(Finder, 'finder')
export default FinderWindow
