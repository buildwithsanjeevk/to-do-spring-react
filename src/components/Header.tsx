import { CheckSquare } from 'lucide-react';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-brand">
          <div className="brand-icon">
            <CheckSquare size={22} />
          </div>

          <div className="brand-info">
            <h1>My Todo App</h1>
            <p>Manage your daily tasks</p>
          </div>
        </div>

        <div className="header-tagline">Stay focused. Get things done.</div>
      </div>
    </header>
  );
}

export default Header;
