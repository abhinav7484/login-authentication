import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const Index = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Welcome to Authentication App</h1>
        <p className="mb-8 text-xl text-muted-foreground">
          {isAuthenticated ? `Hello, ${user?.name}!` : 'Please login or register to continue'}
        </p>
        <div className="flex gap-4 justify-center">
          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button size="lg">Go to Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link to="/login">
                <Button size="lg">Login</Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
