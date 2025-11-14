import { ExploreMenu } from "./Components/Explore-Menu/explore-menu";
import { HeaderComponent } from "./Components/Header-Component/header";
import { NavbarComponent } from "./Components/NavBar-Component/navbar";
import { MainSecComp } from "./Components/MainSection/main-section.jsx";
import { FooterComponenet } from "./Components/Footer-Component/footer.jsx";
import "./App.css"
import { ToastContainer } from "react-toastify";
const App = () => {
    // Add cart function;
    return (
        <>
            <header>
                <NavbarComponent />
                <HeaderComponent />
                <ToastContainer />
            </header>
            <main>
                <ExploreMenu />
                <MainSecComp />
            </main>
            <FooterComponenet />
        </>
    )
}


export default App;
