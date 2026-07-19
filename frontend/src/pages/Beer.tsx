import { useNavigate } from 'react-router-dom'

const fakeBeer = {
  name: 'Punk IPA',
  brewery: 'BrewDog',
  country: 'UK',
  style: 'IPA',
  abv: 5.6,
  description: 'A post-modern classic. Amplified. This is not your average pale ale. Tongue-tingling tropical fruits, and a spiky, bitter, resinous finish.',
  funFact: 'Punk IPA was the first craft beer to be stocked in Tesco in the UK.',
  image: 'https://images.punkapi.com/v2/2.png',
  ingredients: ['Barley', 'Hops', 'Yeast', 'Water'],
  quote: 'The beer that changed everything.',
}

function Beer() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-black text-white flex">
      
      {/* Left side - Beer Image */}
      <div className="w-1/2 h-screen sticky top-0 relative">
      <video
  className="absolute inset-0 w-full h-full object-cover opacity-60"
  src="/bottlesB (1).mp4"
  autoPlay
  loop
  muted
  playsInline
/>
<img
  src={fakeBeer.image}
  alt={fakeBeer.name}
  className="absolute inset-0 w-full h-full object-contain p-16"
/>
        <div className="absolute bottom-12 left-12">
          <p className="text-yellow-500 text-xs tracking-[0.3em] uppercase opacity-60">
            {fakeBeer.quote}
          </p>
        </div>
      </div>

      {/* Right side - Beer Info */}
      <div className="w-1/2 px-16 py-16 overflow-y-auto">
        
        {/* Back button */}
        <button
          onClick={() => navigate('/BeerMenu')}
          className="text-white opacity-40 text-xs tracking-widest uppercase hover:opacity-100 transition-all duration-300 mb-16 block"
        >
          ← Back to menu
        </button>

        {/* Beer name */}
        <h1 className="text-white text-6xl font-thin tracking-widest mb-2">
          {fakeBeer.name}
        </h1>
        <p className="text-yellow-500 text-sm tracking-widest opacity-60 mb-12">
          {fakeBeer.brewery} · {fakeBeer.country}
        </p>

        {/* Tags */}
        <div className="flex gap-4 mb-12">
          <span className="border border-yellow-500 text-yellow-500 text-xs px-4 py-2 tracking-widest">
            {fakeBeer.abv}% ABV
          </span>
          <span className="border border-white text-white opacity-40 text-xs px-4 py-2 tracking-widest">
            {fakeBeer.style}
          </span>
          <span className="border border-white text-white opacity-40 text-xs px-4 py-2 tracking-widest">
            {fakeBeer.country}
          </span>
        </div>

        {/* Description */}
        <div className="mb-12">
          <p className="text-xs tracking-widest uppercase text-yellow-500 opacity-60 mb-4">
            About
          </p>
          <p className="text-white opacity-70 leading-relaxed tracking-wider">
            {fakeBeer.description}
          </p>
        </div>

        {/* Fun Fact */}
        <div className="border-l border-yellow-500 pl-6 mb-12">
          <p className="text-xs tracking-widest uppercase text-yellow-500 opacity-60 mb-2">
            Fun Fact
          </p>
          <p className="text-white opacity-70 leading-relaxed tracking-wider">
            {fakeBeer.funFact}
          </p>
        </div>

        {/* Ingredients */}
        <div className="mb-16">
          <p className="text-xs tracking-widest uppercase text-yellow-500 opacity-60 mb-4">
            Ingredients
          </p>
          <div className="flex gap-3 flex-wrap">
            {fakeBeer.ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="border border-white text-white opacity-40 text-xs px-4 py-2 tracking-widest"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* Next beer button */}
        <button
          onClick={() => navigate('/LastPage')}
          className="border border-yellow-500 text-yellow-500 px-12 py-3 text-xs tracking-widest uppercase hover:bg-yellow-500 hover:text-black transition-all duration-500"
        >
          That's enough for tonight →
        </button>

      </div>
    </div>
  )
}

export default Beer