import HeaderStages from './HeaderStages';
import HeaderActions from './HeaderActions';
import './Header.css';

export default function Header({ projectName = 'Sprint Manager' }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <span className="project-name">{projectName}</span>
      </div>

      <div className="header-center">
        <HeaderStages />
      </div>

      <div className="header-right">
        <HeaderActions />
      </div>
    </header>
  );
}
