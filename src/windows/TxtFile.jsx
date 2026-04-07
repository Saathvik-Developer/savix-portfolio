import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import WindowControls from '#components/WindowControls.jsx'
import { useWindows } from '#store/window.js'

const TxtFile = () => {
  const { windows } = useWindows()
  const data = windows.txtfile.data

  if (!data) return null

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <h2>{data.name}</h2>
      </div>
      <div className="p-6 bg-white max-h-[60vh] overflow-y-auto">
        {data.image && (
          <img src={data.image} alt={data.name} className="w-full h-48 object-cover rounded-lg mb-4" />
        )}
        {data.subtitle && (
          <h3 className="text-xl font-semibold mb-3">{data.subtitle}</h3>
        )}
        <div className="space-y-3 text-gray-700 text-sm">
          {data.description?.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </>
  )
}

const TxtFileWindow = WindowWrapper(TxtFile, 'txtfile')
export default TxtFileWindow
