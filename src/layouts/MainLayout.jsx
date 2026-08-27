import Navbar from "../components/common/Navbar/Navbar";
import Footer from "../components/common/Footer/Footer";
import ScrollProgress from "../components/common/ScrollProgress/ScrollProgress";

const MainLayout = ({ children }) => {
    return (
        <div className="main-layout">
            <ScrollProgress />
            <Navbar />
            <main className="main-layout-content">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
