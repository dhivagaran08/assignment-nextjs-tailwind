import { useState } from 'react'

export default function Gallery(){
  const [images, setImages] = useState(['/placeholder1.png','/placeholder2.png','/placeholder3.png'])

  const handleAdd = () => {
    const url = prompt('Enter image URL')
    if(url) setImages(prev => [...prev, url])
  }

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Gallery</h2>
        <div className="flex items-center gap-3">
          <button onClick={handleAdd} className="px-3 py-1 rounded-full bg-gray-700">+ Add Image</button>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-gray-700">&larr;</button>
            <button className="w-8 h-8 rounded-full bg-gray-700">&rarr;</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {images.map((src,i) => (
          <div key={i} className="h-28 rounded-lg overflow-hidden bg-gray-700 flex items-center justify-center">
            <img src={src} alt={`img-${i}`} className="object-cover w-full h-full"/>
          </div>
        ))}
      </div>
    </div>
  )
}
