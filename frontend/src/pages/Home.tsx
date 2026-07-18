import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      
      {/* Background Video - only visible on hover */}
      <video
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovered ? 'opacity-60' : 'opacity-0'}`}
        src="/pouringB (1).mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay */}
      <div className={`absolute inset-0 bg-black transition-opacity duration-700 ${isHovered ? 'opacity-40' : 'opacity-0'}`} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-yellow-500 text-8xl font-thin tracking-widest mb-4">
          ASAHI
        </h1>
        <p className="text-white text-sm tracking-[0.3em] uppercase mb-12 opacity-60">
          Beer Intelligence
        </p>
        <button
          onClick={() => navigate('/Search')}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="border border-yellow-500 text-yellow-500 px-10 py-3 text-xs tracking-widest uppercase hover:bg-yellow-500 hover:text-black transition-all duration-500"
        >
          Explore
        </button>
      </div>

    </div>
  )
}

export default Home