import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";
import "./Header/Header.css";

export default function Layout({ children }) {
  return (
    <div className="app-layout">
      <Header projectName="TM-Taskmonk" />
      <div className="app-body">
        <Sidebar />
        <main className="app-content">{children}</main>
      </div>
      {/* <main className="app-content">{children}</main> */}
    </div>
  );
}
