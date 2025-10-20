import "./App.css";
import {Link, Routes, Route, BrowserRouter} from "react-router-dom";
import Bai1 from "./Bai1";
import Bai3 from "./Bai3";

function App() {
  return (
    <BrowserRouter>
      <Link to="/bai1">Bài 1</Link>
      <Link to="/bai2">Bài 2</Link>
      <Link to="/bai3">Bài 3</Link>
      <Routes>
        <Route path="/bai1" element={<Bai1 />} />
        <Route path="/bai3" element={<Bai3 />} />
        {/* <Route /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
