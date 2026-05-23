
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './Common/Header'
import Footer from './Common/Footer'
import Home from './Pages/Home'
import Recipe from './Pages/Recipe'
import Search from './Pages/Search'
import Contact from './Pages/Contact'
import RecipeDetails from './Pages/RecipeDetails'
import RecipeByTag from './Pages/RecipeByTag'
function App() {
  return (
    <>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/recipe" element={<Recipe/>} />
          <Route path='/search' element={<Search/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/recipedetails/:id' element={<RecipeDetails/>} />
          <Route path='/recipebytag/:tag' element={<RecipeByTag/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>  
    </>
  )
}

export default App
