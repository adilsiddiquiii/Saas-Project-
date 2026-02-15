import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usersAPI } from '../api/users';
import { Users, TrendingUp, Globe, Activity } from 'lucide-react';
import Card from '../components/ui/Card';
import Loading from '../components/ui/Loading';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const users = await usersAPI.getUsers();
        const companies = new Set(users.map(u => u.company?.name)).size;
        
        setStats({
          totalUsers: users.length,
          companies: companies,
          avgPostsPerUser: Math.round(users.length * 10 / users.length),
          activeUsers: users.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <Loading />;

  return (
    <div>
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {user?.name || 'User'}! 👋
        </h1>
        <p className="text-gray-400">Here's what's happening with your platform today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <span className="text-green-500 text-sm font-medium">+12%</span>
          </div>
          <p className="text-gray-400 text-sm mb-1">Total Users</p>
          <p className="text-3xl font-bold text-white">{stats?.totalUsers}</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-green-500 text-sm font-medium">+8%</span>
          </div>
          <p className="text-gray-400 text-sm mb-1">Active Users</p>
          <p className="text-3xl font-bold text-white">{stats?.activeUsers}</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-purple-500" />
            </div>
            <span className="text-green-500 text-sm font-medium">+5%</span>
          </div>
          <p className="text-gray-400 text-sm mb-1">Companies</p>
          <p className="text-3xl font-bold text-white">{stats?.companies}</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-green-500 text-sm font-medium">+15%</span>
          </div>
          <p className="text-gray-400 text-sm mb-1">Avg Posts/User</p>
          <p className="text-3xl font-bold text-white">{stats?.avgPostsPerUser}</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-bold text-white mb-6">User Growth</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[40, 60, 45, 70, 55, 80, 65, 85, 75, 90, 80, 95].map((height, idx) => (
              <div key={idx} className="flex-1 bg-gradient-primary rounded-t-lg" style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-gray-400">
            <span>Jan</span>
            <span>Dec</span>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-white mb-6">Activity Overview</h3>
          <div className="space-y-4">
            {[
              { label: 'New Users', value: 85, color: 'bg-blue-500' },
              { label: 'Active Sessions', value: 70, color: 'bg-green-500' },
              { label: 'Posts Created', value: 60, color: 'bg-purple-500' },
              { label: 'Comments', value: 45, color: 'bg-orange-500' }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-white font-medium">{item.value}%</span>
                </div>
                <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
