import Header from "../components/Header";
import Footer from "../components/Footer";
import SideMenu from "../components/SideMenu";
import User from "../components/User"

function Feynman() {
    return (
    <>
    <div className="flex min-h-screen">
    <SideMenu/>
    <div className="flex flex-col flex-1">
    <Header>
        <User/>
    </Header>
    <main className="flex-1">
    <h1 className="flex justify-center">Ola</h1>
    </main>
    <Footer/>
    </div>
    </div>
    
    </>
    )
}


export default Feynman;