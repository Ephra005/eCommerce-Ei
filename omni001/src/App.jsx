import {Routes, Route, Link} from "react-router-dom"
import Home from "./pages/Home"
import Auth from "./pages/Auth"
import Checkout from "./pages/Checkout"
import NavBar from "./components/NavBar"
import Boutique from "./pages/Boutique"

function App() {
  return (
    <>
      <NavBar />
      <div className="">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/auth" element={<Auth />}/>
          <Route path="/checkout" element={<Checkout />}/>
          <Route path="/boutique" element={<Boutique/>} />
        </Routes>
      </div>
    </>
  )
}

export default App
