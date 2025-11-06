import "bootrstrap/dist/css/bootstrap.min.css";
import './App.css';
import Menu from "./cpmponents/menu";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Carpart from "./pages/carpart";
import Customer from "./pages/customer";
import Inventory from "./pages/inventory";
import Order from "./pages/order";
import Supplier from "./pages/supplier";


function App() {
  return (
    <div className="App-Content">
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/carpart" element={<carpart />} />
          <Route path="/customer" element={<customer />} />
          <Route path="/inventory" element={<inventory />} />
          <Route path="/order" element={<order />} />
          <Route path="/supplier" element={<supplier />} />
       </Routes>
      </BrowserRouter>

    </div>
 );
}

export default App;
