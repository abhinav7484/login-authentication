import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl pt-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome, {user?.name}!</CardTitle>
            <CardDescription>This is your secured dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">Email:</span> {user?.email}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">Name:</span> {user?.name}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 text-xl font-semibold">Protected Content</h2>
          <p className="text-muted-foreground">
            This page is only accessible to authenticated users. You can add your secured content here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
