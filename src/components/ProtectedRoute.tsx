import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../hooks/redux';

function ProtectedRoute() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const isLoading = useAppSelector((state) => state.auth.isLoading);
  const loadError = useAppSelector((state) => state.auth.loadError);
  const abc = useAppSelector((state) => state.auth);

  console.log({ abc });

  if (isLoading) {
    return <p>Loading your account...</p>;
  }

  if (loadError) {
    return (
      <p role="alert">
        Unable to load your account. Please refresh the page to try again.
      </p>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

export default ProtectedRoute;
