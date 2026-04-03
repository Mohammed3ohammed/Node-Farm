import { Routes, Route} from "react-router-dom";
import Card from "./components/card";
import Product from "./components/Product";
import Home from "./components/Home";
import "./style.css"

function App() {
  return (

      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/card" element={<Card />} />
          <Route path="/product" element={<Product />} />
      </Routes>
  );
}

export default App;
