import { useNavigate } from "react-router-dom";
import "../App.css";
import "../index.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SideMenu from "../components/SideMenu";
import User from "../components/User";

function Dashboard() {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex min-h-screen">
        <SideMenu />
        <div className="flex flex-col flex-1">
          <Header>
            <User/>
          </Header>
          <main className="flex-1">
            <div className="flex text-center items-center justify-center">
              <h1 className="text text-amber-950">
                Seja Bem Vindo a Dashboard do Foco Já!
              </h1>
            </div>
          </main>
          <Footer></Footer>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
