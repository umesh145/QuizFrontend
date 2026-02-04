import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import api from '../../services/api';
import { 
  BookOpenIcon, 
  TrophyIcon, 
  ClockIcon, 
  FireIcon,
  ArrowRightIcon,
  PlayIcon
} from '../../components/Icons';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';

/**
 * User Dashboard Page - Modern 3D Design
 */
export default function Dashboard() {
  const { user } = useAuthStore();
  const [data, setData] = useState(null);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [dashboardRes, profileRes] = await Promise.all([
        api.get('/users/dashboard'),
        api.get('/users/profile')
      ]);
      
      setData(dashboardRes.data.data);
      setStats(profileRes.data.data.stats);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto animate-in">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName}! 👋
        </h1>
        <p className="text-base text-gray-500 mt-1">
          Ready to challenge yourself today?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={BookOpenIcon}
          label="Quizzes Taken"
          value={stats?.quizzesTaken || 0}
          gradient="from-blue-500 to-indigo-600"
        />
        <StatCard
          icon={TrophyIcon}
          label="Avg. Score"
          value={`${stats?.averageScore || 0}%`}
          gradient="from-emerald-500 to-teal-600"
        />
        <StatCard
          icon={ClockIcon}
          label="Total Time"
          value={formatTime(stats?.totalTimeTaken || 0)}
          gradient="from-amber-500 to-orange-600"
        />
        <StatCard
          icon={FireIcon}
          label="Day Streak"
          value={data?.streak || 0}
          gradient="from-rose-500 to-pink-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="card-3d">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <Link to="/history" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                View all →
              </Link>
            </div>
            
            {data?.recentAttempts?.length > 0 ? (
              <div className="space-y-3">
                {data.recentAttempts.map((attempt) => (
                  <Link
                    key={attempt._id}
                    to={`/result/${attempt._id}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100/80 border border-gray-100 transition-all duration-200 group"
                  >
                    <div className="min-w-0">
                      <p className="text-base font-medium text-gray-800 truncate">
                        {attempt.quiz?.title}
                      </p>
                      <p className="text-sm text-gray-400">
                        {new Date(attempt.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                        attempt.isPassed 
                          ? 'bg-emerald-100 text-emerald-600' 
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {attempt.percentage}%
                      </span>
                      <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No activity yet"
                description="Start taking quizzes to see your progress here"
                action={
                  <Link to="/quizzes" className="btn-primary py-2.5 px-5 text-sm">
                    Browse Quizzes
                  </Link>
                }
              />
            )}
          </div>
        </div>

        {/* Continue Quiz / Quick Actions */}
        <div className="space-y-4">
          {/* In Progress */}
          {data?.inProgressAttempts?.length > 0 && (
            <div className="card-3d border-l-4 border-l-amber-400">
              <h3 className="text-base font-semibold text-gray-900 mb-3">Continue Quiz</h3>
              {data.inProgressAttempts.map((attempt) => (
                <Link
                  key={attempt._id}
                  to={`/quiz/${attempt.quiz._id}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 hover:bg-amber-100/80 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
                    <PlayIcon className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-medium text-gray-800 truncate">
                      {attempt.quiz?.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {attempt.quiz?.duration} min remaining
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          <div className="card-3d">
            <h3 className="text-base font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/quizzes"
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100/80 border border-gray-100 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                  <BookOpenIcon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-base font-medium text-gray-800">Browse Quizzes</p>
                  <p className="text-sm text-gray-400">Find new challenges</p>
                </div>
              </Link>
              
              <Link
                to="/profile"
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100/80 border border-gray-100 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:scale-105 transition-transform">
                  <TrophyIcon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-base font-medium text-gray-800">View Profile</p>
                  <p className="text-sm text-gray-400">Check achievements</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component with 3D effect
function StatCard({ icon: Icon, label, value, gradient }) {
  return (
    <div className="card-3d p-5">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

// Skeleton Loader
function DashboardSkeleton() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <Skeleton className="h-7 w-48 mb-2" />
        <Skeleton className="h-5 w-64" />
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card-3d p-5">
            <div className="flex items-center gap-3">
              <Skeleton className="w-12 h-12 rounded-xl" />
              <div>
                <Skeleton className="h-6 w-14 mb-2" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-3d">
          <Skeleton className="h-6 w-36 mb-4" />
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full mb-3 rounded-xl" />
          ))}
        </div>
        <div className="card-3d">
          <Skeleton className="h-6 w-32 mb-4" />
          <Skeleton className="h-16 w-full mb-3 rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
