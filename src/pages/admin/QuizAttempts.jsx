import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';

/**
 * Quiz Attempts Page
 * Shows all users who attempted a specific quiz
 */
export default function QuizAttempts() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState({ total: 0, passed: 0, failed: 0, avgScore: 0 });

  useEffect(() => {
    fetchData();
  }, [id, page]);

  const fetchData = async () => {
    try {
      const [quizRes, attemptsRes] = await Promise.all([
        api.get(`/admin/quizzes/${id}`),
        api.get(`/admin/quizzes/${id}/attempts?page=${page}&limit=20`)
      ]);
      
      setQuiz(quizRes.data.data.quiz);
      setAttempts(attemptsRes.data.data.attempts || []);
      setTotalPages(attemptsRes.data.data.pagination?.pages || 1);
      
      // Calculate stats
      const allAttempts = attemptsRes.data.data.attempts || [];
      const passed = allAttempts.filter(a => a.isPassed).length;
      const failed = allAttempts.length - passed;
      const avgScore = allAttempts.length > 0 
        ? Math.round(allAttempts.reduce((sum, a) => sum + a.percentage, 0) / allAttempts.length)
        : 0;
      
      setStats({
        total: attemptsRes.data.data.pagination?.total || allAttempts.length,
        passed,
        failed,
        avgScore
      });
    } catch (error) {
      console.error('Failed to fetch data:', error);
      toast.error('Failed to load quiz attempts');
      navigate('/admin/quizzes');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '-';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/admin/quizzes"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 mb-2 transition-colors"
          >
            <i className="fas fa-arrow-left"></i>
            Back to Quizzes
          </Link>
          <h1 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <i className="fas fa-users text-indigo-600"></i>
            Quiz Attempts
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {quiz?.title} - View all user attempts
          </p>
        </div>
        <button
          onClick={() => navigate(`/admin/quizzes/${id}/edit`)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
        >
          <i className="fas fa-edit"></i>
          Edit Quiz
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-3d bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
              <i className="fas fa-clipboard-list text-indigo-600"></i>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Attempts</p>
              <p className="text-xl font-bold text-gray-800">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="card-3d bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <i className="fas fa-check-circle text-green-600"></i>
            </div>
            <div>
              <p className="text-xs text-gray-500">Passed</p>
              <p className="text-xl font-bold text-green-600">{stats.passed}</p>
            </div>
          </div>
        </div>
        <div className="card-3d bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <i className="fas fa-times-circle text-red-600"></i>
            </div>
            <div>
              <p className="text-xs text-gray-500">Failed</p>
              <p className="text-xl font-bold text-red-600">{stats.failed}</p>
            </div>
          </div>
        </div>
        <div className="card-3d bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <i className="fas fa-chart-line text-amber-600"></i>
            </div>
            <div>
              <p className="text-xs text-gray-500">Avg Score</p>
              <p className="text-xl font-bold text-amber-600">{stats.avgScore}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attempts Table */}
      <div className="card-3d bg-white rounded-xl overflow-hidden border border-gray-100">
        {attempts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <i className="fas fa-users-slash text-3xl text-gray-400"></i>
            </div>
            <p className="text-gray-500 text-sm">No attempts yet</p>
            <p className="text-gray-400 text-xs mt-1">Users haven't taken this quiz</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-user mr-2 text-indigo-500"></i>User
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-star mr-2 text-indigo-500"></i>Score
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-percentage mr-2 text-indigo-500"></i>Percentage
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-flag mr-2 text-indigo-500"></i>Status
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-clock mr-2 text-indigo-500"></i>Time Taken
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-calendar mr-2 text-indigo-500"></i>Submitted
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-eye-slash mr-2 text-indigo-500"></i>Tab Switches
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {attempts.map((attempt) => (
                    <tr key={attempt._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-medium">
                            {attempt.user?.firstName?.[0]}{attempt.user?.lastName?.[0]}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              {attempt.user?.firstName} {attempt.user?.lastName}
                            </p>
                            <p className="text-xs text-gray-500">{attempt.user?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium text-gray-700">
                          {attempt.score} / {attempt.totalMarks}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                attempt.percentage >= quiz?.passingScore 
                                  ? 'bg-green-500' 
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${attempt.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {attempt.percentage}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {attempt.isPassed ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            <i className="fas fa-check-circle"></i>
                            Passed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                            <i className="fas fa-times-circle"></i>
                            Failed
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">
                          {formatDuration(attempt.timeTaken)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs text-gray-500">
                          {formatDate(attempt.endTime || attempt.createdAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {attempt.tabSwitchCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                            <i className="fas fa-exclamation-triangle"></i>
                            {attempt.tabSwitchCount}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">0</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
                <p className="text-xs text-gray-500">
                  Page {page} of {totalPages}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-1.5 rounded-md hover:bg-white text-gray-500 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="p-1.5 rounded-md hover:bg-white text-gray-500 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
