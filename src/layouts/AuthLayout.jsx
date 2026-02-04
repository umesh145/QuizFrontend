import { Outlet } from 'react-router-dom';

/**
 * Auth Layout - Modern 3D Design
 */
export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex flex-col">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-gradient-to-br from-indigo-200/40 to-purple-200/40 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-gradient-to-br from-pink-200/30 to-orange-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-t from-indigo-100/50 to-transparent rounded-full blur-3xl" />
      </div>
      
      {/* Header */}
      <header className="relative z-10 px-5 py-3">
        <a href="/" className="flex items-center gap-2 w-fit group">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all duration-300">
            <span className="text-white font-bold text-xs">Q</span>
          </div>
          <span className="text-sm font-bold text-gray-900">QuizMaster</span>
        </a>
      </header>
      
      {/* Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 px-5 py-3 text-center">
        <p className="text-xxs text-gray-400">
          © {new Date().getFullYear()} QuizMaster. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
