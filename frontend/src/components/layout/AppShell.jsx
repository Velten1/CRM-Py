import { Outlet } from "react-router-dom";
import { AmbientBackground } from "./AmbientBackground.jsx";
import { Sidebar } from "./Sidebar.jsx";
import { TopBar } from "./TopBar.jsx";

export function AppShell() {
  return (
    <div className="shell">
      <Sidebar />
      <div className="shell-main">
        <AmbientBackground />
        <TopBar />
        <div className="shell-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
