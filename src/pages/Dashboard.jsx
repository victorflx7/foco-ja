import { useNavigate } from "react-router-dom";
import "../App.css";
import "../index.css";
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../firebase";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function Dashboard() {
    const navigate = useNavigate();
    return (
        <>
        <Header>
          <button
              className="h-10 px-4 py-6 bg-[#7AFFC3] rounded-4xl hover:bg-[#55EBA5] flex flex-row justify-center gap-3 items-center transition-all duration-300 ease-out hover:bg-[#55EBA5] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer" onClick={() => navigate("")}
            >
              <img src="user_icon_b.svg" className="h-5 cursor-pointer" />
            </button>
        </Header>
      <main>
        <div className="flex text-center items-center justify-center min-h-screen">
    <h1 className="text-3x1 text-amber-950">Seja Bem Vindo a Dashboard do Foco Já!</h1>
    </div>
    </main>
    <Footer></Footer>
    </>
    )
}

export default Dashboard;