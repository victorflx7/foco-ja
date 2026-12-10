import { useNavigate } from "react-router-dom";
import "../App.css";
import "../index.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SideMenu from "../components/SideMenu";
import User from "../components/User";
import { Outlet } from "react-router-dom";
import Inicio from "../components/Inicio";
import { useLocation } from "react-router-dom";
import Caminho from "../components/Caminho";


const itens = [
  {nome: "Dashboard", icone: "/dashboard_icon.svg", caminho: "/dashboard"},
  { nome: "Método Feynman", icone: "/learning2.svg", caminho: "/dashboard/feynman"},
  { nome: "Spaced Repetition", icone: "/spaced_repetition_icon.svg" },
  { nome: "Active Recall", icone: "/active_recall.svg",},
  { nome: "Mapa Mental", icone: "/learning.svg" , tamanho: "h-8"},
];

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
    const achar = itens.find((achado) => achado.caminho === location.pathname);
  return (
    <>
      <div className="flex min-h-screen">
        <SideMenu />
        <div className="flex flex-col flex-1">
          <Header>
            <User/>
          </Header>
          <div className="border border-gray-200 -translate-y-1 shadow-sm"/>
          <main className="flex-1">
              <Caminho/>
              <Outlet/>  
          </main>
          <Footer/>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
