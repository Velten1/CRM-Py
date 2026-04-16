import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CrmProvider } from "./context/CrmContext.jsx";
import { AppShell } from "./components/layout/AppShell.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ClientsPage from "./pages/ClientsPage.jsx";
import DealsPage from "./pages/DealsPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import "./styles/crm.css";

export default function App() {
  return (
    <BrowserRouter>
      <CrmProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/clientes" element={<ClientsPage />} />
            <Route path="/negocios" element={<DealsPage />} />
            <Route path="/tarefas" element={<TasksPage />} />
            <Route path="/configuracoes" element={<SettingsPage />} />
          </Route>
        </Routes>
      </CrmProvider>
    </BrowserRouter>
  );
}
