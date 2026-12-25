import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./componentes/Header";
import Navbar from "./componentes/Navbar";
import Inicio from "./pages/Inicio";
import Procedimiento from "./componentes/Procedimiento";



function App() {

  return (
    <BrowserRouter>

      <Header />

      <Navbar />

      <Routes>

        <Route path="*" element={<Inicio />} />
        <Route path="/procedimientos/:nombre" element={<Procedimiento />} />
        

      </Routes>

    </BrowserRouter>
  );

}

export default App;
