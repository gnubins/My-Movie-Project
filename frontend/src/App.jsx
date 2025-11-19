import Home from "./pages/Home"
import Favorites from "./pages/Favourites"
import Navbar from "./components/Navbar.jsx"
import {Routes, Route} from "react-router-dom";
import  "./css/App.css"
import Test from "./pages/Test.jsx";


function App() {

  return (
      <>
          <div>
                <Navbar />
          </div>
          <main className="main-content">
              <Routes>
                  <Route path="/" element={<Home/>} />
                  <Route path="/favourites" element={<Favorites/>} />
                  <Route path="/test" element={<Test/>} />
              </Routes>
          </main>
      </>
  )
}

export default App
