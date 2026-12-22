import { useAuth } from "./contexts/AuthContext";
import { Login } from "./pages/Login";
import { Header } from "./components/Header";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Kanban } from "./pages/Kanban";
import { BaseConhecimento } from "./pages/BaseConhecimento";

function App() {

  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p>Carregando...</p>
    )
  }

  return (
    <div>
      {user ?
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Kanban />} />
            <Route path="/base" element={<BaseConhecimento />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter> : <Login />}
    </div>
  )
}

export default App;