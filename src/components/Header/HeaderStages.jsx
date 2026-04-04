import { NavLink, useParams } from 'react-router-dom';

const STAGES = [
  { key: 'backlog', label: 'Backlog' },
  { key: 'Board', label: 'Board' },
  { key: 'sprints', label: 'Sprints' },
];

export default function HeaderStages() {
  const { projectId } = useParams();

  const linkClass = ({ isActive }) =>
    `header-stage${isActive ? ' active' : ''}`;

  return (
    <nav className="header-stages">
      {STAGES.map((s) => (
        <NavLink
          key={s.key}
          to={`/project/${projectId}/${s.key}`}
          className={linkClass}
        >
          {s.label}
        </NavLink>
      ))}
    </nav>
  );
}
