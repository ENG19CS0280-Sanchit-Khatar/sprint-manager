import { NavLink, useParams } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const { projectId } = useParams();

  const linkClass = ({ isActive }) =>
    `sidebar-item${isActive ? " active" : ""}`;

  return (
    <aside className="app-sidebar">
      <nav className="sidebar-nav">
        <NavLink
          to={`/project/${projectId}/backlog`}
          className={linkClass}
        >
          Backlog
        </NavLink>

        <NavLink
          to={`/project/${projectId}/board`}
          className={linkClass}
        >
          Board
        </NavLink>

        <NavLink
          to={`/project/${projectId}/sprints`}
          className={linkClass}
        >
          Sprints
        </NavLink>
      </nav>
    </aside>
  );
}
