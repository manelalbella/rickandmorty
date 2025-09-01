import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import CharacterGrid from "./components/character-grid";
import CharacterDetail from "./components/character-detail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route index element={<CharacterGrid />} />
          <Route path="/character/:id" element={<CharacterDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
