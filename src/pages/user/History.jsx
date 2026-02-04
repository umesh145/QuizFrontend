import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';

/**
 * Quiz History Page
 * Shows all past quiz attempts
 */
export default function History() {
  const [attempts, setAttempts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchHistory(page);
  }, [page]);

  const fetchHistory = async (p) => {
    setIsLoading(true);
    try {
      const response = await api.get(`/users/history?page=${p}&limit=10`);
      setAttempts(response.data.data.attempts);
      setPagination(response.data.data.pagination);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading && page === 1) {
    return (
      <div className="max-w-3xl mx-auto">
        <Skeleton className="h-7 w-32 mb-6" />
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full mb-3 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-in">
      <h1 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
        <i className="fas fa-history text-indigo-600"></i>
        Quiz History
      </h1>

      {attempts.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-clock text-2xl text-gray-400"></i>
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">No history yet</h3>
          <p className="text-sm text-gray-500 mb-4">Complete some quizzes to see your history here</p>
          <Link to="/quizzes" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
            <i className="fas fa-book-open"></i>
            Browse Quizzes
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {attempts.map((attempt) => (
            <Link
              key={attempt._id}
              to={`/result/${attempt._id}`}
              className="bg-white rounded-xl shadow-md p-4 border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-all"
            >
              {/* Status Icon */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                attempt.isPassed 
                  ? 'bg-green-100' 
                  : 'bg-red-100'
              }`}>
                {attempt.isPassed ? (
                  <i className="fas fa-check-circle text-xl text-green-600"></i>
                ) : (
                  <i className="fas fa-times-circle text-xl text-red-600"></i>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-800 truncate">
                  {attempt.quiz?.title || 'Unknown Quiz'}
                </h3>
                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <i className="fas fa-folder text-indigo-400"></i>
                    {attempt.quiz?.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="fas fa-clock text-gray-400"></i>
                    {formatTime(attempt.timeTaken)}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="fas fa-calendar text-gray-400"></i>
                    {formatDate(attempt.createdAt)}
                  </span>
                </div>
              </div>

              {/* Score */}
              <div className="text-right flex-shrink-0">
                <p className={`text-lg font-semibold ${
                  attempt.isPassed ? 'text-green-600' : 'text-red-600'
                }`}>
                  {attempt.percentage}%
                </p>
                <p className="text-xs text-gray-500">
                  {attempt.score}/{attempt.totalMarks}
                </p>
              </div>

              <i className="fas fa-chevron-right text-gray-400 flex-shrink-0"></i>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            <i className="fas fa-chevron-left"></i>
            Previous
          </button>
          <span className="flex items-center text-sm text-gray-600 px-4">
            Page {page} of {pagination.pages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
            disabled={page === pagination.pages}
            className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            Next
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}
    </div>
  );
}
