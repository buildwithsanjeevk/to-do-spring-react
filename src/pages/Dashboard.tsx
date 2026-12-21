import { useDispatch } from 'react-redux';
import { useAppSelector } from '../hooks/redux';
import { logout } from '../features/auth/authSlice';

function Dashboard() {
  const dispatch = useDispatch();

  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <div>
      <h1>Dashboard Page</h1>
      <p>Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
      <p> Welcom {user?.name ?? 'User'}</p>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}

export default Dashboard;
