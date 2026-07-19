import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Search() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('Beers')
  const navigate = useNavigate()

  const filters = ['Beers', 'Country', 'ABV%', 'Brands']

  return (
    <div className="relative h-screen w-screen bg-black overflow-hidden flex">
      
      {/* Left side - Bartender video */}
      <div className="w-1/2 h-full relative">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          src="/bartender.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black opacity-30" />
        <div className="relative z-10 flex flex-col justify-end h-full p-12">
          <p className="text-white text-2xl font-thin tracking-widest opacity-80">
            What would you like
          </p>
          <p className="text-yellow-500 text-4xl font-thin tracking-widest">
            to drink tonight?
          </p>
        </div>
      </div>

      {/* Right side - Search */}
      <div className="w-1/2 h-full flex flex-col items-center justify-center px-16">
        
        {/* Logo */}
        <h1 className="text-yellow-500 text-4xl font-thin tracking-widest mb-12">
          ASAHI
        </h1>

        {/* Search bar */}
        <div className="w-full mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search beers, breweries, styles..."
            className="w-full bg-transparent border-b border-yellow-500 text-white text-lg py-3 px-2 outline-none placeholder-white placeholder-opacity-30 tracking-wider"
          />
        </div>

        {/* Filter pills */}
        <div className="flex gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 text-xs tracking-widest uppercase border transition-all duration-300 ${
                activeFilter === filter
                  ? 'border-yellow-500 bg-yellow-500 text-black'
                  : 'border-white text-white opacity-50 hover:opacity-100'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search button */}
        <button
          onClick={() => navigate('/BeerMenu')}
          className="border border-yellow-500 text-yellow-500 px-12 py-3 text-xs tracking-widest uppercase hover:bg-yellow-500 hover:text-black transition-all duration-500"
        >
          Serve Me
        </button>

      </div>
    </div>
  )
}

export default Search