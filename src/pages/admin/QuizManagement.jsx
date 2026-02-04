import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';

/**
 * Quiz Management Page
 * Admin page for managing all quizzes
 */
export default function QuizManagement() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteModal, setDeleteModal] = useState({ open: false, quiz: null });
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchQuizzes();
  }, [page, status]);

  const fetchQuizzes = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', 10);
      if (status) params.append('status', status);
      if (search) params.append('search', search);

      const response = await api.get(`/admin/quizzes?${params}`);
      setQuizzes(response.data.data.quizzes);
      setTotalPages(response.data.data.pagination.pages);
    } catch (error) {
      console.error('Failed to fetch quizzes:', error);
      toast.error('Failed to load quizzes');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchQuizzes();
  };

  const handleDelete = async () => {
    if (!deleteModal.quiz) return;
    
    setIsDeleting(true);
    try {
      await api.delete(`/quizzes/${deleteModal.quiz._id}`);
      toast.success('Quiz deleted successfully');
      setDeleteModal({ open: false, quiz: null });
      fetchQuizzes();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete quiz';
      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };

  const getStatusBadge = (quiz) => {
    const now = new Date();
    const start = quiz.settings?.startDate ? new Date(quiz.settings.startDate) : null;
    const end = quiz.settings?.endDate ? new Date(quiz.settings.endDate) : null;

    if (!quiz.isPublished) {
      return <span className="badge badge-warning">Draft</span>;
    }
    if (end && now > end) {
      return <span className="badge bg-gray-500/20 text-gray-400">Ended</span>;
    }
    if (start && now < start) {
      return <span className="badge badge-info">Scheduled</span>;
    }
    return <span className="badge badge-success">Live</span>;
  };

  if (isLoading && quizzes.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-9 w-32" />
        </div>
        <div className="card">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full mb-2" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <i className="fas fa-folder-open text-indigo-600"></i>
            Quiz Management
          </h1>
          <p className="text-sm text-gray-500">Create and manage quizzes</p>
        </div>
        <Link to="/admin/quizzes/new" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
          <i className="fas fa-plus"></i>
          Create Quiz
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-4 border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search quizzes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 text-sm"
              />
            </div>
          </form>
          <div className="relative w-40">
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="w-full appearance-none pr-8 pl-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 text-sm bg-white"
            >
              <option value="">All Status</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs"></i>
          </div>
        </div>
      </div>

      {/* Quizzes Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-0">
        {quizzes.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-search text-2xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">No quizzes found</h3>
            <p className="text-sm text-gray-500 mb-4">Create your first quiz to get started</p>
            <Link to="/admin/quizzes/new" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
              <i className="fas fa-plus"></i>
              Create Quiz
            </Link>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-book-open mr-2 text-indigo-500"></i>Quiz
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-folder mr-2 text-indigo-500"></i>Category
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-info-circle mr-2 text-indigo-500"></i>Status
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-question-circle mr-2 text-indigo-500"></i>Questions
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-users mr-2 text-indigo-500"></i>Attempts
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-clock mr-2 text-indigo-500"></i>Duration
                    </th>
                    <th className="text-right text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-cog mr-2 text-indigo-500"></i>Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {quizzes.map((quiz) => (
                    <tr
                      key={quiz._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-indigo-600">
                              {quiz.title[0]}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              {quiz.title}
                            </p>
                            <p className="text-xs text-gray-500 truncate max-w-[200px]">
                              {quiz.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">
                          {quiz.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {getStatusBadge(quiz)}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">
                          {quiz.questionCount || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <i className="fas fa-user text-xs text-gray-400"></i>
                          {quiz.attemptCount || 0}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <i className="fas fa-clock text-xs text-gray-400"></i>
                          {quiz.settings?.duration || 30}m
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => navigate(`/admin/quizzes/${quiz._id}/attempts`)}
                            className="p-1.5 rounded-md hover:bg-green-50 text-gray-500 hover:text-green-600 transition-colors"
                            title="View Attempts"
                          >
                            <i className="fas fa-users"></i>
                          </button>
                          <button
                            onClick={() => navigate(`/admin/quizzes/${quiz._id}/edit`)}
                            className="p-1.5 rounded-md hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 transition-colors"
                            title="Edit"
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button
                            onClick={() => setDeleteModal({ open: true, quiz })}
                            className="p-1.5 rounded-md hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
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

      {/* Delete Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setDeleteModal({ open: false, quiz: null })}
          />
          <div className="relative bg-white rounded-xl p-6 max-w-md w-full shadow-2xl border border-gray-100 animate-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <i className="fas fa-exclamation-triangle text-red-600 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Delete Quiz
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete "{deleteModal.quiz?.title}"? This action
              cannot be undone and all associated questions and attempts will be deleted.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModal({ open: false, quiz: null })}
                className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <i className="fas fa-trash"></i>
                {isDeleting ? 'Deleting...' : 'Delete Quiz'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
