import { BrowserRouter, Route, Routes, Link } from "react-router";
import Home from "./Home"
import About from "./About";
import Users from "./Users";
import Contact from "./Contact";
import FirstUser from "./FirstUser";
import SecondUser from "./SecondUser";

function App() {
  return (
    <BrowserRouter>

      <div id="nav">
        <Link to="/" id="icon">#</Link>
        <Link to="/Home" >Home</Link>
        <Link to="/Users">Users</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact1</Link>
      </div>


      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Users" element={<Users></Users>} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Users/FirstUser" element={<FirstUser />} />
        <Route path="/Users/SecondUser" element={<SecondUser />} />
      </Routes>



    </BrowserRouter>
  )
}

export default App;
