import { useQuery } from '@tanstack/react-query';
import { Music, TrendingUp, Users, LogOut } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { User } from '@shared/schema';

export default function Dashboard() {
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ['/api/auth/me'],
  });

  const handleLogout = () => {
    window.location.href = '/auth/logout';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black pt-24 pb-20">
        <div className="container mx-auto px-4">
          <Skeleton className="h-12 w-64 bg-white/10 mb-8" />
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-32 bg-white/10" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-accent mb-2" data-testid="text-welcome">
              Welcome Back, {user?.name || 'Artist'}
            </h1>
            <p className="text-white/60">{user?.email}</p>
          </div>
          <Button
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-black mt-4 md:mt-0"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center">
                <Music className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-white/60">Your Releases</p>
                <p className="text-3xl font-bold text-white" data-testid="stat-releases">0</p>
              </div>
            </div>
          </Card>

          <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-white/60">Total Streams</p>
                <p className="text-3xl font-bold text-white" data-testid="stat-streams">0</p>
              </div>
            </div>
          </Card>

          <Card className="bg-card/50 border-accent/30 p-6 backdrop-blur-glass hover-elevate">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-white/60">Followers</p>
                <p className="text-3xl font-bold text-white" data-testid="stat-followers">0</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass mb-12">
          <h2 className="text-2xl font-bold text-accent mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <a href="/submit" data-testid="link-submit-music">
              <Button
                variant="outline"
                className="w-full border-accent/50 text-white hover:bg-accent hover:text-black justify-start"
              >
                <Music className="w-5 h-5 mr-3" />
                Submit New Music
              </Button>
            </a>
            <a href="/releases" data-testid="link-view-releases">
              <Button
                variant="outline"
                className="w-full border-accent/50 text-white hover:bg-accent hover:text-black justify-start"
              >
                <TrendingUp className="w-5 h-5 mr-3" />
                View Your Releases
              </Button>
            </a>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-card/50 border-accent/30 p-8 backdrop-blur-glass">
          <h2 className="text-2xl font-bold text-accent mb-6">Recent Activity</h2>
          <div className="text-center py-12">
            <Music className="w-16 h-16 text-accent/30 mx-auto mb-4" />
            <p className="text-white/60">No recent activity</p>
            <p className="text-sm text-white/40 mt-2">
              Submit your first track to get started!
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
