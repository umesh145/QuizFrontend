import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import {
  TrendingUpIcon,
  UsersIcon,
  BookOpenIcon,
  ClipboardIcon,
  ClockIcon,
  TrophyIcon,
  ChevronDownIcon,
  DownloadIcon,
} from '../../components/Icons';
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
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

/**
 * Analytics Page
 * Detailed analytics and insights for admin (Light Theme)
 */
export default function Analytics() {
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');
  const [analytics, setAnalytics] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      // Fetch both analytics and dashboard stats
      const [analyticsRes, dashboardRes] = await Promise.all([
        api.get(`/admin/analytics?range=${timeRange}`),
        api.get('/admin/dashboard')
      ]);
      const backendData = analyticsRes.data.data;
      const dashboardData = dashboardRes.data.data;
      
      // Transform backend data to frontend format
      const transformedData = transformBackendData(backendData, dashboardData);
      setAnalytics(transformedData);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
      toast.error('Failed to load analytics data');
      setAnalytics(getEmptyData());
    } finally {
      setIsLoading(false);
    }
  };

  const transformBackendData = (backendData, dashboardData) => {
    // Use real stats from dashboard
    const stats = dashboardData?.stats || {};
    const overview = {
      totalUsers: stats.totalUsers || 0,
      totalQuizzes: stats.totalQuizzes || 0,
      totalAttempts: stats.totalAttempts || 0,
      averageScore: 0,
      passRate: stats.passRate || 0,
      avgTimeSpent: 0,
    };

    // Calculate average score from attempts
    const attemptsData = backendData.attemptTrend || [];
    if (attemptsData.length > 0) {
      const totalScore = attemptsData.reduce((sum, item) => sum + (item.avgScore || 0), 0);
      overview.averageScore = Math.round(totalScore / attemptsData.length);
    }

    // Transform attempt trend
    const attemptsTrend = (backendData.attemptTrend || []).map(item => ({
      date: formatDate(item._id),
      attempts: item.count,
      users: Math.floor(item.count * 0.6),
    }));

    // Transform category performance
    const categoryPerformance = (backendData.categoryPerformance || []).map(item => ({
      category: item._id || 'Uncategorized',
      avgScore: Math.round(item.avgScore || 0),
      attempts: item.attempts || 0,
    }));

    // Transform difficulty stats
    const difficultyBreakdown = (backendData.difficultyStats || []).map(item => ({
      name: item._id ? item._id.charAt(0).toUpperCase() + item._id.slice(1) : 'Unknown',
      value: item.count || 0,
      color: item._id === 'easy' ? '#22c55e' : item._id === 'medium' ? '#f59e0b' : '#ef4444',
    }));

    // Transform user trend
    const userGrowth = (backendData.userTrend || []).map(item => ({
      month: formatDate(item._id),
      users: item.count,
    }));

    // Transform top quizzes from dashboard
    const topQuizzes = (dashboardData?.quizPerformance || []).map(quiz => ({
      title: quiz.title,
      attempts: quiz.attemptCount || 0,
      avgScore: Math.round(quiz.averageScore || 0),
    }));

    return {
      overview,
      attemptsTrend,
      scoreDistribution: generateScoreDistribution(dashboardData?.passFailStats),
      categoryPerformance,
      difficultyBreakdown,
      topQuizzes,
      userGrowth,
    };
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const generateScoreDistribution = (passFailStats) => {
    if (!passFailStats) return [];
    const passed = passFailStats.passed || 0;
    const failed = passFailStats.failed || 0;
    const total = passed + failed;
    if (total === 0) return [];
    
    // Approximate distribution based on pass/fail
    return [
      { range: '0-40%', count: Math.round(failed * 0.6) },
      { range: '41-60%', count: Math.round(failed * 0.4) },
      { range: '61-80%', count: Math.round(passed * 0.5) },
      { range: '81-100%', count: Math.round(passed * 0.5) },
    ];
  };

  const getEmptyData = () => ({
    overview: {
      totalUsers: 0,
      totalQuizzes: 0,
      totalAttempts: 0,
      averageScore: 0,
      passRate: 0,
      avgTimeSpent: 0,
    },
    attemptsTrend: [],
    scoreDistribution: [],
    categoryPerformance: [],
    difficultyBreakdown: [],
    topQuizzes: [],
    userGrowth: [],
  });

  const handleExport = async (type) => {
    setIsExporting(true);
    try {
      const response = await api.get(`/admin/export/${type}`, {
        responseType: 'blob',
      });
      
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}-export-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      toast.success(`${type} data exported successfully`);
    } catch (error) {
      toast.error('Failed to export data');
    } finally {
      setIsExporting(false);
    }
  };

  const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#e879f9'];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  const data = analytics || getEmptyData();

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Analytics</h1>
          <p className="text-xs text-gray-500">Platform insights and performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-1.5 pr-8 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 shadow-sm"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="all">All time</option>
            </select>
            <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
          </div>
          <button
            onClick={() => handleExport('attempts')}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm disabled:opacity-50"
          >
            <DownloadIcon className="w-3 h-3" />
            Export
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <StatCard
          icon={UsersIcon}
          label="Total Users"
          value={data.overview.totalUsers.toLocaleString()}
          color="indigo"
        />
        <StatCard
          icon={BookOpenIcon}
          label="Total Quizzes"
          value={data.overview.totalQuizzes}
          color="purple"
        />
        <StatCard
          icon={ClipboardIcon}
          label="Total Attempts"
          value={data.overview.totalAttempts.toLocaleString()}
          color="violet"
        />
        <StatCard
          icon={TrendingUpIcon}
          label="Avg Score"
          value={`${data.overview.averageScore}%`}
          color="emerald"
        />
        <StatCard
          icon={TrophyIcon}
          label="Pass Rate"
          value={`${data.overview.passRate}%`}
          color="amber"
        />
        <StatCard
          icon={ClockIcon}
          label="Avg Time"
          value={`${data.overview.avgTimeSpent}m`}
          color="rose"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Attempts Trend */}
        <div className="card-3d bg-white p-4 rounded-xl">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            Activity Trend
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.attemptsTrend}>
                <defs>
                  <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={10} />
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
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Area
                  type="monotone"
                  dataKey="attempts"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAttempts)"
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorUsers)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Score Distribution */}
        <div className="card-3d bg-white p-4 rounded-xl">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            Score Distribution
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.scoreDistribution}>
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
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Category Performance */}
        <div className="card-3d bg-white p-4 rounded-xl lg:col-span-2">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            Category Performance
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categoryPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#9ca3af" fontSize={10} />
                <YAxis dataKey="category" type="category" stroke="#9ca3af" fontSize={10} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '11px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                />
                <Bar dataKey="avgScore" fill="#6366f1" radius={[0, 4, 4, 0]} name="Avg Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="card-3d bg-white p-4 rounded-xl">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            Difficulty Breakdown
          </h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.difficultyBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.difficultyBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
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
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {data.difficultyBreakdown.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[10px]">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-500">{item.name}</span>
                <span className="font-medium text-gray-700">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Quizzes */}
        <div className="card-3d bg-white p-4 rounded-xl">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            Top Quizzes by Attempts
          </h3>
          <div className="space-y-2">
            {data.topQuizzes.map((quiz, index) => (
              <div
                key={quiz.title}
                className="flex items-center gap-3 p-2 rounded-lg bg-gray-50/80 border border-gray-100"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-sm">
                  <span className="text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-700 truncate">{quiz.title}</p>
                  <p className="text-[10px] text-gray-400">{quiz.attempts} attempts</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-800">{quiz.avgScore}%</p>
                  <p className="text-[10px] text-gray-400">avg score</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Growth */}
        <div className="card-3d bg-white p-4 rounded-xl">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            User Growth
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={10} />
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
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  const iconColorClasses = {
    indigo: 'bg-indigo-100 text-indigo-600',
    purple: 'bg-purple-100 text-purple-600',
    violet: 'bg-violet-100 text-violet-600',
    emerald: 'bg-emerald-100 text-emerald-600',
    amber: 'bg-amber-100 text-amber-600',
    rose: 'bg-rose-100 text-rose-600',
  };

  return (
    <div className="card-3d p-3 rounded-xl bg-white border border-gray-100">
      <div className="flex items-center gap-2.5">
        <div className={`w-8 h-8 rounded-lg ${iconColorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800">{value}</p>
          <p className="text-[10px] text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}
