import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import Footer from "./components/Footer/Footer";
import Privacy from "./pages/Privacy/Privacy";
import Terms from "./pages/Terms/Terms";
import Notfound from "./pages/Notfound/Notfound";
import SinglePost from "./pages/SinglePost/SinglePost";

function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen flex flex-col selection:bg-orange-500 selection:text-white">
      <Navbar />
      <div className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<SinglePost />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/*" element={<Notfound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
