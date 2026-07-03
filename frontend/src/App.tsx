import { Navigate, Route, Routes } from "react-router-dom";
import { NotFoundPage } from "./pages/NotFoundPage";
import { TodoDetailPage } from "./pages/TodoDetailPage";
import { TodosPage } from "./pages/TodosPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<TodosPage />} />
      <Route path="/todos/:todoId" element={<TodoDetailPage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
