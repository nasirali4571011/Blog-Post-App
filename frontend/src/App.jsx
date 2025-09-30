import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SingleBlog from "./pages/SingleBlog";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import Dashboard from "./pages/Dashboard";

const App = () => {
  const location = useLocation();

  // ✅ Also include "/" because it renders Signup by default
  const hideHeaderFooter = ["/", "/login", "/register"].includes(location.pathname);

  return (
    <div className="max-w-7xl mx-auto">
      {!hideHeaderFooter && <Navbar />}
      
      <Routes>
        <Route path="/" element={<Signup />} />            {/* ✅ Default route is Signup */}
        <Route path="/register" element={<Signup />} />    {/* Signup page */}
        <Route path="/login" element={<Login />} />        {/* Login page */}
        <Route path="/home" element={<Home />} />          {/* ✅ Home moved to /home */}
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
      </Routes>

      {!hideHeaderFooter && <Footer />}
      <ToastContainer />
    </div>
  );
};

export default App;
