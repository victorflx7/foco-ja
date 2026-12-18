import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard";
import Feynman from "./pages/Feynman";
import Inicio from "./components/Inicio";
import Atividades from "./pages/Atividades";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Inicio/>}/>
        <Route path="feynman" element={<Feynman/>} />
        <Route path="atividades" element={<Atividades/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
