import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import About from "./component/About";
import Home from "./component/Home";
import Packages from "./component/Packages";
import Cart from "./component/Cart";
import Gallery from "./component/Gallery";
import Contact from "./component/Contact";
import ContactSuccess from "./component/ContactSuccess";

function App() {
  return (
    <BrowserRouter>
      <Navbar></Navbar>

      <Routes>
        <Route path="home" element={<Home/>}></Route>
        <Route path="/about" element={<About />} />
        <Route path="/packages" element={<Packages></Packages>}></Route>
        <Route path="/cart" element={<Cart></Cart>}></Route>
        <Route path="/gallery" element={<Gallery></Gallery>}></Route>
        <Route path="/contact" element={<Contact></Contact>}></Route>
        {/* <Route path=""element={<ContactSuccess></ContactSuccess>}></Route> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
