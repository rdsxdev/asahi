import  {BrowserRouter, Routes, Route}  from 'react-router-dom'
import Home from './pages/Home'
import Beer from './pages/Beer'
import Search from './pages/Search'
import LastPage from './pages/LastPage'
import BeerMenu from './pages/BeerMenu'
function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/Search" element={<Search />}/>
<Route path="/Beer" element={<Beer />}/>
<Route path="/BeerMenu" element={<BeerMenu />}/>
<Route path="/LastPage" element={<LastPage />}/>
</Routes>
</BrowserRouter>
)
}
export default App