import { Routes, Route, Navigate, useParams } from "react-router";
import HomePage from "./pages/HomePage";
import CreatePages from "./pages/CreatePages";
import NoteDetailPage from "./pages/NoteDetailPage";

const NoteRedirect = () => {
  const { id } = useParams();
  return <Navigate to={`/notes/${id}`} replace />;
};

const App = () => {
  return (
    <div className="relative h-full w-full">
    <div className="absolute insert-0 -z-10 h-full items-center px-5 py-24 
    [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]"/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePages />} />
        <Route path="/note/:id" element={<NoteRedirect />} />
        <Route path="/notes/:id" element={<NoteDetailPage />} />
      </Routes>
    </div>
  );
}

export default App;