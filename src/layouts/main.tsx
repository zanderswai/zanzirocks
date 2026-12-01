import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { useReveal } from "@/hooks/use-reveal";

export default function MainLayout() {
  useReveal();
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <Outlet />
      <Footer />
      {/* New pages open at the top, #anchors scroll to their section, and the
          back button returns to where you were */}
      <ScrollRestoration />
    </div>
  );
}
