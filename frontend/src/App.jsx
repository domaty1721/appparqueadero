import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Usuarios from "./pages/Usuarios";
import Vehiculos from "./pages/Vehiculos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/vehiculos" element={<Vehiculos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
