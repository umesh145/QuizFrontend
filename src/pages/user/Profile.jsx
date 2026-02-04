import { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import api from '../../services/api';
import toast from 'react-hot-toast';
import {
  UserIcon,
  TrophyIcon,
  ClockIcon,
  BookOpenIcon,
  EyeIcon,
  EyeOffIcon
} from '../../components/Icons';
import Skeleton from '../../components/Skeleton';

/**
 * Profile Page - Modern 3D Design
 */
export default function Profile() {
  const { user, updateProfile, changePassword } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  
  // Profile form
  const [profileForm, setProfileForm] = useState({
    firstName: '',
    lastName: '',
  });
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  
  // Password form
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
  });
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    if (user) {
      setProfileForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
      });
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/users/profile');
      setStats(response.data.data.stats);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsSavingProfile(true);
    
    try {
      await updateProfile(profileForm);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    if (passwordForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    
    setIsSavingPassword(true);
    
    try {
      await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      toast.success('Password changed successfully');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to change password';
      toast.error(message);
    } finally {
      setIsSavingPassword(false);
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto">
        <Skeleton className="h-20 w-full rounded-2xl mb-5" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in">
      {/* Profile Header */}
      <div className="card-3d mb-5">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <span className="text-lg font-bold text-white">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </span>
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900">
              {user?.firstName} {user?.lastName}
            </h1>
            <p className="text-xxs text-gray-500">{user?.email}</p>
            <span className={`badge mt-1 ${user?.role === 'admin' ? 'badge-error' : 'badge-primary'}`}>
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
          <StatCard 
            icon={BookOpenIcon} 
            label="Quizzes Taken" 
            value={stats.quizzesTaken}
            gradient="from-blue-500 to-indigo-600"
          />
          <StatCard 
            icon={TrophyIcon} 
            label="Average Score" 
            value={`${stats.averageScore}%`}
            gradient="from-emerald-500 to-teal-600"
          />
          <StatCard 
            icon={ClockIcon} 
            label="Total Time" 
            value={formatTime(stats.totalTimeTaken)}
            gradient="from-amber-500 to-orange-600"
          />
          <StatCard 
            icon={UserIcon} 
            label="Passed" 
            value={stats.passedQuizzes}
            gradient="from-rose-500 to-pink-600"
          />
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 mb-3 p-1 bg-gray-100 rounded-xl">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'profile'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Edit Profile
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'password'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Change Password
        </button>
      </div>

      {/* Profile Form */}
      {activeTab === 'profile' && (
        <div className="card-3d">
          <h2 className="text-sm font-bold text-gray-900 mb-3">Edit Profile</h2>
          
          <form onSubmit={handleProfileSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xxs font-semibold text-gray-600 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={profileForm.firstName}
                  onChange={(e) => setProfileForm(p => ({ ...p, firstName: e.target.value }))}
                  className="input"
                />
              </div>
              <div>
                <label className="block text-xxs font-semibold text-gray-600 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={profileForm.lastName}
                  onChange={(e) => setProfileForm(p => ({ ...p, lastName: e.target.value }))}
                  className="input"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xxs font-semibold text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="input opacity-60 cursor-not-allowed bg-gray-50"
              />
              <p className="text-xxs text-gray-400 mt-0.5">Email cannot be changed</p>
            </div>
            
            <button
              type="submit"
              disabled={isSavingProfile}
              className="btn-primary py-1.5 text-xs"
            >
              {isSavingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Password Form */}
      {activeTab === 'password' && (
        <div className="card-3d">
          <h2 className="text-sm font-bold text-gray-900 mb-3">Change Password</h2>
          
          <form onSubmit={handlePasswordSubmit} className="space-y-3">
            <div>
              <label className="block text-xxs font-semibold text-gray-600 mb-1">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showPasswords.current ? 'text' : 'password'}
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm(p => ({ ...p, currentPassword: e.target.value }))}
                  className="input pr-9"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords(s => ({ ...s, current: !s.current }))}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPasswords.current ? (
                    <EyeOffIcon className="w-3.5 h-3.5" />
                  ) : (
                    <EyeIcon className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-xxs font-semibold text-gray-600 mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPasswords.new ? 'text' : 'password'}
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm(p => ({ ...p, newPassword: e.target.value }))}
                  className="input pr-9"
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords(s => ({ ...s, new: !s.new }))}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPasswords.new ? (
                    <EyeOffIcon className="w-3.5 h-3.5" />
                  ) : (
                    <EyeIcon className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-xxs font-semibold text-gray-600 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm(p => ({ ...p, confirmPassword: e.target.value }))}
                className="input"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isSavingPassword}
              className="btn-primary py-1.5 text-xs"
            >
              {isSavingPassword ? 'Changing...' : 'Change Password'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, gradient }) {
  return (
    <div className="card-3d p-2.5">
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
          <Icon className="w-3.5 h-3.5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">{value}</p>
          <p className="text-xxs text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}
