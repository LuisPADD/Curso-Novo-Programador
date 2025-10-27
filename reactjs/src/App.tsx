import { Routes, Route } from "react-router-dom";
import Contato from "./Pages/Contato";
import Sobre from "./Pages/Sobre";
import NotFound from "./Pages/NotFound";
import Home from "./Pages/Home";
import Produto from "./Pages/Produto";



function App() {

  return (

    <div>
      <div>SITE INSTITUCIONAL</div>
      <hr />
      <br />

      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/sobre" element={<Sobre />}/>
        <Route path="/produto/:slug/:nome" element={<Produto />}/>

        <Route path="/contato" element={<Contato />}/>
        <Route path="*" element={<NotFound />}/>

      </Routes>

      <br />
      <hr />
      <div>Rodapé</div>
    </div>


  );
}

export default App;
