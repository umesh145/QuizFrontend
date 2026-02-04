import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Skeleton from '../../components/Skeleton';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

/**
 * Admin Dashboard Page
 * Overview of platform statistics and activity (Light Theme with FA Icons)
 */
export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentAttempts, setRecentAttempts] = useState([]);
  const [chartData, setChartData] = useState({
    attemptsTrend: [],
    categoryData: [],
    scoreDistribution: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      const data = response.data.data;
      
      setStats(data.stats || {
        totalUsers: 0,
        totalQuizzes: 0,
        totalAttempts: 0,
        averageScore: 0
      });
      
      setRecentAttempts(data.recentAttempts || []);
      
      // Transform real data for charts
      setChartData({
        attemptsTrend: (data.attemptsPerDay || []).map(item => ({
          name: item._id,
          attempts: item.count
        })),
        categoryData: (data.quizPerformance || []).slice(0, 4).map(item => ({
          name: item.category || 'General',
          value: item.attemptCount || 0
        })),
        scoreDistribution: data.passFailStats ? [
          { range: 'Passed', count: data.passFailStats.passed || 0 },
          { range: 'Failed', count: data.passFailStats.failed || 0 }
        ] : []
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc'];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon="fa-users"
          label="Total Users"
          value={stats?.totalUsers || 0}
          color="indigo"
        />
        <StatCard
          icon="fa-book-open"
          label="Total Quizzes"
          value={stats?.totalQuizzes || 0}
          color="purple"
        />
        <StatCard
          icon="fa-clipboard-list"
          label="Total Attempts"
          value={stats?.totalAttempts || 0}
          color="violet"
        />
        <StatCard
          icon="fa-trophy"
          label="Pass Rate"
          value={`${stats?.passRate || 0}%`}
          color="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Attempts Trend */}
        <div className="card-3d bg-white rounded-xl p-4">
          <h3 className="text-xs font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <i className="fas fa-chart-line text-indigo-500"></i>
            Quiz Attempts (Last 7 Days)
          </h3>
          <div className="h-48">
            {chartData.attemptsTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData.attemptsTrend}>
                  <defs>
                    <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} />
                  <YAxis stroke="#9ca3af" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '11px',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="attempts"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAttempts)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-xs">
                <i className="fas fa-chart-area mr-2"></i>No data available
              </div>
            )}
          </div>
        </div>

        {/* Score Distribution */}
        <div className="card-3d bg-white rounded-xl p-4">
          <h3 className="text-xs font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <i className="fas fa-chart-bar text-purple-500"></i>
            Pass/Fail Distribution
          </h3>
          <div className="h-48">
            {chartData.scoreDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.scoreDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="range" stroke="#9ca3af" fontSize={10} />
                  <YAxis stroke="#9ca3af" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '11px',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                    }}
                  />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-xs">
                <i className="fas fa-chart-bar mr-2"></i>No data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Quiz Categories */}
        <div className="card-3d bg-white rounded-xl p-4">
          <h3 className="text-xs font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <i className="fas fa-folder text-amber-500"></i>
            Quiz Categories
          </h3>
          <div className="h-48 flex items-center justify-center">
            {chartData.categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartData.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '11px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            ) : (
              <div className="text-gray-400 text-xs">
                <i className="fas fa-pie-chart mr-2"></i>No data available
              </div>
            )}
          </div>
          {chartData.categoryData.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-2">
              {chartData.categoryData.map((cat, index) => (
                <div key={cat.name} className="flex items-center gap-2 text-[10px]">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-gray-500">{cat.name}</span>
                  <span className="text-gray-700 font-medium ml-auto">{cat.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Attempts */}
        <div className="card-3d bg-white rounded-xl p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-gray-700 flex items-center gap-2">
              <i className="fas fa-history text-green-500"></i>
              Recent Attempts
            </h3>
            <Link
              to="/admin/analytics"
              className="text-xs text-indigo-500 hover:text-indigo-600 flex items-center gap-1 font-medium"
            >
              View All <i className="fas fa-arrow-right text-[10px]"></i>
            </Link>
          </div>
          <div className="space-y-2">
            {recentAttempts.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4">
                <i className="fas fa-inbox mr-2"></i>No attempts yet
              </p>
            ) : (
              recentAttempts.map((attempt) => (
                <div
                  key={attempt._id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {attempt.user?.firstName?.[0]}{attempt.user?.lastName?.[0]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-700 truncate">
                      {attempt.user?.firstName} {attempt.user?.lastName}
                    </p>
                    <p className="text-[10px] text-gray-400 truncate">
                      {attempt.quiz?.title}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-semibold ${
                      attempt.passed ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {attempt.percentage?.toFixed(0) || 0}%
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400">
                      <i className="fas fa-clock"></i>
                      {Math.floor((attempt.timeTaken || 0) / 60)}m
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          to="/admin/quizzes/new"
          className="card-3d bg-white rounded-xl p-3 hover:shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center">
              <i className="fas fa-plus text-indigo-600"></i>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700 group-hover:text-indigo-600">
                Create Quiz
              </p>
              <p className="text-[10px] text-gray-400">Add new quiz</p>
            </div>
          </div>
        </Link>
        <Link
          to="/admin/users"
          className="card-3d bg-white rounded-xl p-3 hover:shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
              <i className="fas fa-users text-purple-600"></i>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700 group-hover:text-purple-600">
                Manage Users
              </p>
              <p className="text-[10px] text-gray-400">View all users</p>
            </div>
          </div>
        </Link>
        <Link
          to="/admin/quizzes"
          className="card-3d bg-white rounded-xl p-3 hover:shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center">
              <i className="fas fa-folder-open text-violet-600"></i>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700 group-hover:text-violet-600">
                Quiz Library
              </p>
              <p className="text-[10px] text-gray-400">Manage quizzes</p>
            </div>
          </div>
        </Link>
        <Link
          to="/admin/analytics"
          className="card-3d bg-white rounded-xl p-3 hover:shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center">
              <i className="fas fa-chart-line text-amber-600"></i>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700 group-hover:text-amber-600">
                Analytics
              </p>
              <p className="text-[10px] text-gray-400">View insights</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  const colorClasses = {
    indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
    violet: { bg: 'bg-violet-100', text: 'text-violet-600' },
    amber: { bg: 'bg-amber-100', text: 'text-amber-600' },
  };

  return (
    <div className="card-3d bg-white rounded-xl p-4">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg ${colorClasses[color].bg} flex items-center justify-center`}>
          <i className={`fas ${icon} ${colorClasses[color].text}`}></i>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-800">{value}</p>
          <p className="text-[10px] text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}
