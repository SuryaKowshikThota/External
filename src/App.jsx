import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HeadLine from "./HeadLine";
import BreakingNews from "./BreakingNews";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">HeadLines</Link> |
        <Link to="/breaking">Breaking News</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HeadLine />} />
        <Route path="/breaking" element={<BreakingNews />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;