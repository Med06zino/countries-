import Header from "../components/Header";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import { Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <>
            <Header />
            <main className="container">
                <Outlet />
            </main>
            <Footer />
            <BackToTop />
        </>
    );
}

export default MainLayout;