import { useNavigate } from "react-router-dom";
import "../App.css";
import "../index.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SideMenu from "../components/SideMenu";
import User from "../components/User";
import { Outlet } from "react-router-dom";
import Caminho from "../components/Caminho";

function Dashboard() {
  return (
    <>
      <div className="flex min-h-screen ">
        <SideMenu />
        <div className="flex flex-col flex-1 min-w-0">
          <Header>
            <User/>
          </Header>
          <div className="border border-gray-200 shadow-sm"/>
          <main className="flex-1 min-w-0 flex flex-col">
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
