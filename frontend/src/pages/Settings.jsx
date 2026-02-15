import { useState, useContext } from 'react';
import { useAuth } from '../hooks/useAuth';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Moon, Sun, User, Bell, Shield } from 'lucide-react';

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme, isDark } = useContext(ThemeContext);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save settings logic
    alert('Settings saved successfully!');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg text-black dark:text-white">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-blue-500" />
              </div>
              <h2 className="text-xl font-bold text-white">Profile Information</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
              />

              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Bio
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows="4"
                  className="input resize-none"
                />
              </div>

              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </form>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-500" />
              </div>
              <h2 className="text-xl font-bold text-white">Security</h2>
            </div>

            <div className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
              />
              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
              />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="••••••••"
              />
              <Button variant="primary">
                Update Password
              </Button>
            </div>
          </Card>
        </div>

        {/* Preferences */}
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                {isDark ? <Moon className="w-5 h-5 text-yellow-500" /> : <Sun className="w-5 h-5 text-yellow-500" />}
              </div>
              <h2 className="text-xl font-bold text-white">Appearance</h2>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-3">Theme</p>
                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between p-4 bg-dark-bg rounded-lg hover:bg-dark-lighter transition-all"
                >
                  <span className="text-white font-medium">
                    {isDark ? 'Dark Mode' : 'Light Mode'}
                  </span>
                  <div className={`w-12 h-6 rounded-full transition-all ${isDark ? 'bg-primary-purple' : 'bg-gray-600'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-0.5 transition-all ${isDark ? 'ml-6' : 'ml-1'}`} />
                  </div>
                </button>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-white">Notifications</h2>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Email Notifications', enabled: true },
                { label: 'Push Notifications', enabled: false },
                { label: 'SMS Notifications', enabled: true },
                { label: 'Weekly Summary', enabled: true }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                  <span className="text-white text-sm">{item.label}</span>
                  <div className={`w-10 h-5 rounded-full transition-all ${item.enabled ? 'bg-primary-purple' : 'bg-gray-600'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full mt-0.5 transition-all ${item.enabled ? 'ml-5' : 'ml-1'}`} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
