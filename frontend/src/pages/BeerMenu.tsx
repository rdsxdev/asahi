import { useNavigate } from 'react-router-dom'

const fakeBeers = [
  { id: 1, name: 'Punk IPA', brewery: 'BrewDog', country: 'UK', style: 'IPA', abv: 5.6, image: 'punkipa.jpg' },
  { id: 2, name: 'Guinness Draught', brewery: 'Guinness', country: 'Ireland', style: 'Stout', abv: 4.2, image: 'guinness.jpg' },
  { id: 3, name: 'Weihenstephaner', brewery: 'Weihenstephan', country: 'Germany', style: 'Wheat', abv: 5.4, image: 'weihenstephaner.jpg' },
  { id: 4, name: 'La Chouffe', brewery: 'Achouffe', country: 'Belgium', style: 'Golden Ale', abv: 8.0, image: 'lachouffe.jpg' },
  { id: 5, name: 'Sierra Nevada Pale Ale', brewery: 'Sierra Nevada', country: 'USA', style: 'Pale Ale', abv: 5.6, image: 'sierra.jpg' },
  { id: 6, name: 'Corona Extra', brewery: 'Grupo Modelo', country: 'Mexico', style: 'Lager', abv: 4.5, image: 'corona.jpg' },
]

function BeerMenu() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-black text-white px-12 py-10">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-yellow-500 text-3xl font-thin tracking-widest">ASAHI</h1>
        <p className="text-white opacity-40 text-sm tracking-widest uppercase">
          {fakeBeers.length} beers found
        </p>
        <button
          onClick={() => navigate('/Search')}
          className="text-white opacity-40 text-xs tracking-widest uppercase hover:opacity-100 transition-all duration-300"
        >
          ← Back
        </button>
      </div>

      {/* Beer Grid */}
      <div className="grid grid-cols-3 gap-8">
        {fakeBeers.map((beer) => (
          <div
            key={beer.id}
            onClick={() => navigate(`/Beer`)}
            className="cursor-pointer group"
          >
            {/* Beer Image */}
            <div className="w-full h-64 bg-zinc-900 mb-4 overflow-hidden">
              <img
                src={beer.image}
                alt={beer.name}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            {/* Beer Info */}
            <h2 className="text-white text-lg font-thin tracking-wider mb-1">
              {beer.name}
            </h2>
            <p className="text-white opacity-40 text-xs tracking-widest mb-3">
              {beer.brewery} · {beer.country}
            </p>
            <div className="flex gap-3">
              <span className="border border-yellow-500 text-yellow-500 text-xs px-3 py-1 tracking-widest">
                {beer.abv}% ABV
              </span>
              <span className="border border-white text-white opacity-40 text-xs px-3 py-1 tracking-widest">
                {beer.style}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default BeerMenu