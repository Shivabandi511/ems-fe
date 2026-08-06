import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      <Sidebar />

      <div className="lg:ml-72">

        <Header />

        <main className="pt-20 lg:pt-6 px-4 md:px-6">
          <Outlet />
        </main>

        <Footer />

      </div>

    </div>
  );
};

export default MainLayout;