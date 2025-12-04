import { Routes, Route } from "react-router-dom";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";
import CreatePage from "./pages/CreatePage";
import EditPage from "./pages/EditPage";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />

      <div style={{ marginTop: 20 }}>
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/items/:id" element={<DetailPage />} />
          <Route path="/items/:id/edit" element={<EditPage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </div>
    </>
  );
}
