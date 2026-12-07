import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Concepts from "./pages/Concepts";
import Forms from "./pages/Forms";
import FluxDemo from "./pages/FluxDemo";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">R</span> React Practical</div>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/concepts">Components & State</NavLink>
          <NavLink to="/forms">Forms</NavLink>
          <NavLink to="/flux">Flux</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/concepts" element={<Concepts />} />
          <Route path="/forms" element={<Forms />} />
          <Route path="/flux" element={<FluxDemo />} />
          <Route path="*" element={<section className="panel"><h2>Page not found</h2><p>Use the navigation links above.</p></section>} />
        </Routes>
      </main>
      <footer>React.js practical assignment · Built with React, JSX, and Vite</footer>
    </div>
  );
}
