import { Link } from 'react-router-dom';
import { CheckSquare, Folder, ArrowRight } from 'lucide-react';
import { useAppSelector } from '../hooks/redux';
import './Dashboard.css';

function Dashboard() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Manage your work and stay productive.</p>
        </div>
      </div>

      <section className="welcome-card">
        <div>
          <span className="welcome-label">YOUR WORKSPACE</span>
          <h2>Welcome back, {user?.name ?? 'User'}!</h2>
          <p>Ready to make today productive? Let's get things done.</p>
        </div>
        <div className="welcome-icon">
          <CheckSquare size={42} />
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Quick Access</h2>
        <div className="quick-access-grid">
          <Link to="/todos" className="quick-access-card">
            <div className="quick-card-icon purple">
              <CheckSquare size={22} />
            </div>
            <h3>My Todos</h3>
            <p>View and manage your daily tasks.</p>
            <span className="quick-card-link">
              Open Todos <ArrowRight size={16} />
            </span>
          </Link>

          <Link to="/categories" className="quick-access-card">
            <div className="quick-card-icon blue">
              <Folder size={22} />
            </div>
            <h3>Categories</h3>
            <p>Organize your tasks into categories.</p>
            <span className="quick-card-link">
              Open Categories <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
