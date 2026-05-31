import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import Mercedes from "./Pages/Mercedes";
import BMW from "./Pages/BMW";
import Audi from "./Pages/Audi";
import ContactUs from "./Pages/ContactUs";
import "./App.css";
import Footer from "./Components/Footer";
function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Mercedes" element={<Mercedes />} />
        <Route path="/BMW" element={<BMW/>} />
        <Route path="/Audi" element={<Audi />} />
       <Route path="/ContactUs" element={<ContactUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;