import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Feed from "./pages/student/Feed.jsx";
import GigDetail from "./pages/student/GigDetail.jsx";
import Applications from "./pages/student/Applications.jsx";
import Progress from "./pages/student/Progress.jsx";
import EmployerHome from "./pages/employer/EmployerHome.jsx";
import PostGig from "./pages/employer/PostGig.jsx";
import Applicants from "./pages/employer/Applicants.jsx";

function Only({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === "employer" ? "/employer" : "/gigs"} replace />;
  return children;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/gigs" element={<Only role="student"><Feed /></Only>} />
          <Route path="/gigs/:id" element={<Only role="student"><GigDetail /></Only>} />
          <Route path="/applications" element={<Only role="student"><Applications /></Only>} />
          <Route path="/progress" element={<Only role="student"><Progress /></Only>} />

          <Route path="/employer" element={<Only role="employer"><EmployerHome /></Only>} />
          <Route path="/employer/post" element={<Only role="employer"><PostGig /></Only>} />
          <Route path="/employer/gigs/:id" element={<Only role="employer"><Applicants /></Only>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
