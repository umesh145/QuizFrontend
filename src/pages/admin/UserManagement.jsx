import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';

/**
 * User Management Page
 * Admin page for managing all users
 */
export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [actionModal, setActionModal] = useState({ open: false, type: null, user: null });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [page, role]);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', 10);
      if (role) params.append('role', role);
      if (search) params.append('search', search);

      const response = await api.get(`/admin/users?${params}`);
      setUsers(response.data.data.users);
      setTotalPages(response.data.data.pagination.pages);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchUsers();
  };

  const handleAction = async () => {
    if (!actionModal.user) return;
    
    setIsProcessing(true);
    try {
      if (actionModal.type === 'role') {
        const newRole = actionModal.user.role === 'admin' ? 'user' : 'admin';
        await api.put(`/admin/users/${actionModal.user._id}/role`, { role: newRole });
        toast.success(`User role updated to ${newRole}`);
      } else if (actionModal.type === 'delete') {
        await api.delete(`/admin/users/${actionModal.user._id}`);
        toast.success('User deleted successfully');
      }
      setActionModal({ open: false, type: null, user: null });
      fetchUsers();
    } catch (error) {
      const message = error.response?.data?.message || 'Operation failed';
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (isLoading && users.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-48" />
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
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
          <i className="fas fa-users text-indigo-600"></i>
          User Management
        </h1>
        <p className="text-sm text-gray-500">Manage users and their roles</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-4 border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 text-sm"
              />
            </div>
          </form>
          <div className="relative w-36">
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setPage(1);
              }}
              className="w-full appearance-none pr-8 pl-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 text-sm bg-white"
            >
              <option value="">All Roles</option>
              <option value="user">Users</option>
              <option value="admin">Admins</option>
            </select>
            <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs"></i>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-0">
        {users.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-users text-2xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">No users found</h3>
            <p className="text-sm text-gray-500">Try adjusting your search or filter</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-user mr-2 text-indigo-500"></i>User
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-shield-alt mr-2 text-indigo-500"></i>Role
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-clipboard-list mr-2 text-indigo-500"></i>Quizzes Taken
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-chart-line mr-2 text-indigo-500"></i>Avg Score
                    </th>
                    <th className="text-left text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-calendar-alt mr-2 text-indigo-500"></i>Joined
                    </th>
                    <th className="text-right text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3">
                      <i className="fas fa-cog mr-2 text-indigo-500"></i>Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr
                      key={user._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-indigo-600">
                              {user.firstName?.[0]}{user.lastName?.[0]}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${user.role === 'admin' ? 'bg-red-100 text-red-700' : 'bg-indigo-100 text-indigo-700'}`}>
                          <i className={`fas ${user.role === 'admin' ? 'fa-crown' : 'fa-user'} mr-1`}></i>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">
                          {user.stats?.quizzesTaken || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">
                          {(user.stats?.averageScore || 0).toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">
                          {formatDate(user.createdAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setActionModal({ open: true, type: 'role', user })}
                            className="p-1.5 rounded-md hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 transition-colors"
                            title={user.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                          >
                            <i className="fas fa-shield-alt"></i>
                          </button>
                          <button
                            onClick={() => setActionModal({ open: true, type: 'delete', user })}
                            className="p-1.5 rounded-md hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
                            title="Delete User"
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

      {/* Action Modal */}
      {actionModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setActionModal({ open: false, type: null, user: null })}
          />
          <div className="relative bg-white rounded-xl p-6 max-w-md w-full shadow-2xl border border-gray-100 animate-in">
            {actionModal.type === 'role' ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-shield-alt text-indigo-600 text-xl"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {actionModal.user?.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  Are you sure you want to {actionModal.user?.role === 'admin' ? 'revoke admin privileges from' : 'grant admin privileges to'}{' '}
                  <strong>{actionModal.user?.firstName} {actionModal.user?.lastName}</strong>?
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-exclamation-triangle text-red-600 text-xl"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Delete User
                  </h3>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  Are you sure you want to delete{' '}
                  <strong>{actionModal.user?.firstName} {actionModal.user?.lastName}</strong>?
                  This action cannot be undone and all their data will be permanently deleted.
                </p>
              </>
            )}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setActionModal({ open: false, type: null, user: null })}
                className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAction}
                disabled={isProcessing}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${actionModal.type === 'delete' ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg'}`}
              >
                <i className={`fas ${actionModal.type === 'delete' ? 'fa-trash' : 'fa-check'}`}></i>
                {isProcessing ? 'Processing...' : actionModal.type === 'role' ? 'Confirm' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
