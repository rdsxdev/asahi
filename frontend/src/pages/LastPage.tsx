import { useNavigate } from 'react-router-dom'

function LastPage() {
  const navigate = useNavigate()

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        src="/lastpage.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
        
        <h1 className="text-yellow-500 text-8xl font-thin tracking-widest mb-6">
          Last Call
        </h1>
        
        <p className="text-white opacity-40 text-sm tracking-[0.3em] uppercase mb-16">
          Thanks for drinking with us
        </p>

        <div className="flex gap-6">
          <button
            onClick={() => navigate('/')}
            className="border border-yellow-500 text-yellow-500 px-10 py-3 text-xs tracking-widest uppercase hover:bg-yellow-500 hover:text-black transition-all duration-500"
          >
            Start Over
          </button>
          <button
            onClick={() => navigate('/Search')}
            className="border border-white text-white opacity-40 px-10 py-3 text-xs tracking-widest uppercase hover:opacity-100 transition-all duration-500"
          >
            Search Again
          </button>
        </div>

      </div>

    </div>
  )
}

export default LastPage