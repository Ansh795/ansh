import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Sidebar from "./Components/sidebar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Explore from "./Pages/Explore";
import Technology from "./Pages/Technology";
import Operations from "./Pages/Operations";
import Analytics from "./Pages/Analytics";
import Contact from "./Pages/Contact";

function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <div className="app" data-theme={theme}>
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="app-layout">
        <Sidebar
          isOpen={sidebarOpen}
          closeSidebar={() => setSidebarOpen(false)}
        />

        {sidebarOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="main-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/operations" element={<Operations />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
