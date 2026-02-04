import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

/**
 * Landing Page - Modern 3D Design with Animations
 */
export default function Landing() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-100/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-18 py-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 group-hover:scale-110 animate-pulse-glow">
                <i className="fas fa-book-open text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">QuizMaster</span>
            </Link>
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <Link to="/dashboard" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-7 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-base">
                  <i className="fas fa-th-large mr-2"></i>Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors px-5 py-2.5">
                    Sign In
                  </Link>
                  <Link to="/register" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-7 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-base">
                    Get Started Free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-24 px-4 sm:px-6 relative overflow-hidden">
        {/* Animated decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large gradient orbs */}
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-br from-indigo-300/60 to-purple-300/60 rounded-full blur-3xl animate-float" />
          <div className="absolute top-40 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-pink-300/50 to-orange-300/50 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-t from-indigo-200/70 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-10 w-72 h-72 bg-gradient-to-br from-cyan-300/50 to-blue-300/50 rounded-full blur-3xl animate-float-delay" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-violet-400/50 to-fuchsia-400/50 rounded-full blur-3xl animate-float" />
          {/* Extra cyan orb */}
          <div className="absolute top-[15%] right-[10%] w-64 h-64 bg-gradient-to-br from-cyan-400/40 to-teal-400/40 rounded-full blur-3xl animate-float-slow" style={{animationDelay: '0.5s'}} />
          {/* Extra violet/fuchsia orb */}
          <div className="absolute bottom-[25%] left-[5%] w-56 h-56 bg-gradient-to-br from-violet-500/35 to-fuchsia-500/35 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}} />
          {/* Bright cyan accent orb */}
          <div className="absolute top-[60%] right-[5%] w-48 h-48 bg-gradient-to-br from-cyan-300/60 to-sky-400/60 rounded-full blur-2xl animate-bounce-soft" />
          {/* Deep violet accent orb */}
          <div className="absolute top-[35%] left-[3%] w-40 h-40 bg-gradient-to-br from-fuchsia-400/45 to-purple-500/45 rounded-full blur-2xl animate-float-delay" style={{animationDelay: '2s'}} />
          
          {/* Floating 3D Shapes */}
          <div className="absolute top-32 left-16 w-20 h-20 animate-float-delay">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-500 shadow-2xl rotate-12 opacity-80"></div>
          </div>
          <div className="absolute top-48 right-20 w-16 h-16 animate-float">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-pink-400 to-rose-500 shadow-2xl opacity-70"></div>
          </div>
          <div className="absolute bottom-32 left-24 w-14 h-14 animate-float-slow">
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-2xl -rotate-12 opacity-75"></div>
          </div>
          <div className="absolute top-64 right-32 w-12 h-12 animate-bounce-soft">
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 shadow-2xl rotate-45 opacity-70"></div>
          </div>
          <div className="absolute top-80 left-[20%] w-10 h-10 animate-float">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-2xl opacity-60"></div>
          </div>
          <div className="absolute bottom-48 right-[25%] w-8 h-8 animate-bounce-soft">
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 shadow-2xl rotate-12 opacity-65"></div>
          </div>
          {/* Extra rounded shapes */}
          <div className="absolute top-[25%] left-[45%] w-6 h-6 animate-float" style={{animationDelay: '0.8s'}}>
            <div className="w-full h-full rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-500 shadow-xl opacity-70"></div>
          </div>
          <div className="absolute bottom-[20%] right-[15%] w-14 h-14 animate-float-delay" style={{animationDelay: '1.2s'}}>
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 shadow-2xl -rotate-6 opacity-65"></div>
          </div>
          <div className="absolute top-[55%] right-[40%] w-8 h-8 animate-bounce-soft" style={{animationDelay: '0.4s'}}>
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-xl rotate-[30deg] opacity-60"></div>
          </div>
          <div className="absolute bottom-[45%] left-[12%] w-10 h-10 animate-float-slow" style={{animationDelay: '1.8s'}}>
            <div className="w-full h-full rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 shadow-xl opacity-55"></div>
          </div>
          <div className="absolute top-[70%] left-[35%] w-7 h-7 animate-float" style={{animationDelay: '2.2s'}}>
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-xl rotate-45 opacity-60"></div>
          </div>
          <div className="absolute top-[40%] right-[12%] w-9 h-9 animate-bounce-soft" style={{animationDelay: '0.6s'}}>
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 shadow-xl -rotate-12 opacity-65"></div>
          </div>
          
          {/* Animated SVG wave lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.12]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d946ef" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <path d="M0,150 Q300,50 600,150 T1200,150 T1800,150" fill="none" stroke="url(#lineGradient1)" strokeWidth="2.5" className="animate-pulse" />
            <path d="M0,250 Q350,150 700,250 T1400,250" fill="none" stroke="url(#lineGradient2)" strokeWidth="2" className="animate-pulse" style={{animationDelay: '0.5s'}} />
            <path d="M0,350 Q400,250 800,350 T1600,350" fill="none" stroke="url(#lineGradient1)" strokeWidth="1.5" className="animate-pulse" style={{animationDelay: '1s'}} />
            <path d="M0,450 Q250,380 500,450 T1000,450 T1500,450" fill="none" stroke="url(#lineGradient3)" strokeWidth="2" className="animate-pulse" style={{animationDelay: '1.5s'}} />
            <path d="M0,550 Q300,480 600,550 T1200,550" fill="none" stroke="url(#lineGradient2)" strokeWidth="1.5" className="animate-pulse" style={{animationDelay: '2s'}} />
            {/* Curved decorative waves */}
            <path d="M-100,100 C200,50 400,180 700,120 S1000,200 1300,150" fill="none" stroke="url(#lineGradient3)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '0.7s'}} />
            <path d="M-50,500 C150,450 350,520 550,470 S850,530 1150,480" fill="none" stroke="url(#lineGradient1)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '1.3s'}} />
          </svg>
          
          {/* Decorative icons floating */}
          <div className="absolute top-40 left-[10%] animate-float text-indigo-300/50 text-4xl">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <div className="absolute top-60 right-[15%] animate-float-slow text-purple-300/50 text-3xl">
            <i className="fas fa-trophy"></i>
          </div>
          <div className="absolute bottom-40 right-[10%] animate-float-delay text-pink-300/50 text-4xl">
            <i className="fas fa-star"></i>
          </div>
          <div className="absolute bottom-32 left-[15%] animate-bounce-soft text-amber-300/50 text-3xl">
            <i className="fas fa-lightbulb"></i>
          </div>
          {/* Brain icons */}
          <div className="absolute top-[30%] right-[8%] animate-float text-emerald-300/50 text-3xl">
            <i className="fas fa-brain"></i>
          </div>
          <div className="absolute top-[65%] left-[18%] animate-float-slow text-cyan-400/45 text-2xl" style={{animationDelay: '0.9s'}}>
            <i className="fas fa-brain"></i>
          </div>
          <div className="absolute bottom-[18%] right-[35%] animate-bounce-soft text-violet-300/40 text-xl" style={{animationDelay: '1.4s'}}>
            <i className="fas fa-brain"></i>
          </div>
          {/* Award icons */}
          <div className="absolute bottom-[35%] left-[8%] animate-float-slow text-cyan-300/50 text-3xl">
            <i className="fas fa-award"></i>
          </div>
          <div className="absolute top-[50%] right-[22%] animate-float text-fuchsia-300/45 text-2xl" style={{animationDelay: '0.6s'}}>
            <i className="fas fa-award"></i>
          </div>
          <div className="absolute top-[75%] right-[8%] animate-float-delay text-indigo-300/40 text-xl" style={{animationDelay: '1.1s'}}>
            <i className="fas fa-award"></i>
          </div>
          {/* Chart-line icons */}
          <div className="absolute top-[45%] left-[5%] animate-bounce-soft text-rose-300/50 text-3xl">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="absolute bottom-[55%] right-[6%] animate-float text-teal-300/45 text-2xl" style={{animationDelay: '0.3s'}}>
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="absolute top-[22%] left-[25%] animate-float-slow text-purple-300/40 text-xl" style={{animationDelay: '1.7s'}}>
            <i className="fas fa-chart-line"></i>
          </div>
          {/* Extra icons */}
          <div className="absolute top-[38%] left-[42%] animate-float text-sky-300/40 text-2xl" style={{animationDelay: '2.1s'}}>
            <i className="fas fa-rocket"></i>
          </div>
          <div className="absolute bottom-[28%] left-[28%] animate-bounce-soft text-pink-300/45 text-xl" style={{animationDelay: '0.8s'}}>
            <i className="fas fa-bolt"></i>
          </div>
          <div className="absolute top-[58%] right-[28%] animate-float-delay text-amber-300/40 text-2xl" style={{animationDelay: '1.6s'}}>
            <i className="fas fa-gem"></i>
          </div>
          
          {/* Sparkle particles - scattered across */}
          <div className="absolute top-[20%] left-[30%] w-2 h-2 bg-indigo-400 rounded-full animate-pulse opacity-70"></div>
          <div className="absolute top-[35%] right-[35%] w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-[50%] left-[40%] w-2 h-2 bg-pink-400 rounded-full animate-pulse opacity-65" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-[25%] right-[25%] w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse opacity-70" style={{animationDelay: '0.3s'}}></div>
          <div className="absolute bottom-[40%] left-[35%] w-2 h-2 bg-emerald-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.7s'}}></div>
          <div className="absolute bottom-[30%] right-[40%] w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse opacity-65" style={{animationDelay: '1.2s'}}></div>
          {/* Additional sparkles */}
          <div className="absolute top-[15%] left-[50%] w-2 h-2 bg-fuchsia-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.2s'}}></div>
          <div className="absolute top-[42%] left-[15%] w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '0.9s'}}></div>
          <div className="absolute top-[55%] right-[18%] w-2 h-2 bg-teal-400 rounded-full animate-pulse opacity-65" style={{animationDelay: '1.4s'}}></div>
          <div className="absolute bottom-[22%] left-[22%] w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.4s'}}></div>
          <div className="absolute bottom-[48%] right-[30%] w-2 h-2 bg-rose-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '1.1s'}}></div>
          <div className="absolute top-[68%] left-[55%] w-1.5 h-1.5 bg-indigo-300 rounded-full animate-pulse opacity-65" style={{animationDelay: '1.6s'}}></div>
          <div className="absolute top-[32%] left-[60%] w-2 h-2 bg-purple-300 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.6s'}}></div>
          <div className="absolute bottom-[35%] left-[48%] w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse opacity-70" style={{animationDelay: '1.8s'}}></div>
          <div className="absolute top-[78%] right-[45%] w-2 h-2 bg-fuchsia-300 rounded-full animate-pulse opacity-55" style={{animationDelay: '0.1s'}}></div>
          <div className="absolute top-[12%] right-[42%] w-1.5 h-1.5 bg-violet-300 rounded-full animate-pulse opacity-65" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-[15%] right-[22%] w-2 h-2 bg-emerald-300 rounded-full animate-pulse opacity-60" style={{animationDelay: '1.3s'}}></div>
          <div className="absolute top-[62%] left-[8%] w-1.5 h-1.5 bg-amber-300 rounded-full animate-pulse opacity-70" style={{animationDelay: '0.8s'}}></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200/50 text-base font-semibold text-indigo-600 mb-8 shadow-lg animate-bounce-soft">
            <i className="fas fa-sparkles animate-pulse"></i>
            <span>Next-Generation Learning Platform</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-8 tracking-tight">
            Master Any Subject with
            <span className="block mt-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Interactive Quizzes
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Create, share, and take quizzes with our powerful platform. Perfect for educators, 
            trainers, and knowledge seekers who want to learn smarter.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link to="/register" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-10 rounded-2xl shadow-2xl hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300 inline-flex items-center gap-3 text-lg group transform hover:scale-105">
              Start Learning Free
              <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform duration-300"></i>
            </Link>
            <Link to="/login" className="bg-white text-gray-700 font-bold py-4 px-10 rounded-2xl border-2 border-gray-200 shadow-xl hover:shadow-2xl hover:border-indigo-300 transition-all duration-300 text-lg transform hover:scale-105">
              <i className="fas fa-play-circle mr-3 text-indigo-600"></i>
              View Demo
            </Link>
          </div>
          
          <div className="flex items-center justify-center gap-10 mt-14">
            {[
              { icon: 'fa-check-circle', text: 'Free to use' },
              { icon: 'fa-credit-card', text: 'No credit card' },
              { icon: 'fa-bolt', text: 'Instant access' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-base text-gray-500">
                <i className={`fas ${item.icon} text-emerald-500 text-lg`}></i>
                {item.text}
              </div>
            ))}
          </div>
          
          {/* 3D Mockup Preview */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none h-32 bottom-0 top-auto"></div>
            <div className="bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 rounded-3xl p-2 shadow-2xl transform perspective-1000 hover:rotate-x-2 transition-transform duration-500 max-w-4xl mx-auto">
              <div className="bg-gray-800 rounded-2xl p-6 relative overflow-hidden">
                {/* Browser mockup header */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="flex-1 mx-4 bg-gray-700 rounded-lg py-1 px-4 text-xs text-gray-400">quizmaster.com/dashboard</div>
                </div>
                {/* Mockup content */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-xl p-4 h-24 animate-pulse"></div>
                  <div className="bg-gradient-to-br from-emerald-500/30 to-teal-500/30 rounded-xl p-4 h-24 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="bg-gradient-to-br from-amber-500/30 to-orange-500/30 rounded-xl p-4 h-24 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  <div className="bg-gradient-to-br from-pink-500/30 to-rose-500/30 rounded-xl p-4 h-24 animate-pulse" style={{animationDelay: '0.6s'}}></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-700/50 rounded-xl p-4 h-40"></div>
                  <div className="bg-gray-700/50 rounded-xl p-4 h-40"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        {/* Background decorations for features */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient orbs */}
          <div className="absolute top-20 right-[10%] w-72 h-72 bg-gradient-to-br from-cyan-200/40 to-blue-200/40 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-20 left-[5%] w-64 h-64 bg-gradient-to-br from-violet-200/35 to-fuchsia-200/35 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}} />
          <div className="absolute top-1/2 left-[50%] w-80 h-80 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl animate-float-delay" />
          
          {/* Floating shapes */}
          <div className="absolute top-16 left-[15%] w-8 h-8 animate-float">
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 shadow-lg rotate-12 opacity-50"></div>
          </div>
          <div className="absolute bottom-24 right-[12%] w-10 h-10 animate-bounce-soft" style={{animationDelay: '0.5s'}}>
            <div className="w-full h-full rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-500 shadow-lg opacity-45"></div>
          </div>
          <div className="absolute top-[40%] right-[8%] w-6 h-6 animate-float-slow" style={{animationDelay: '1.2s'}}>
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg -rotate-12 opacity-50"></div>
          </div>
          
          {/* Sparkles */}
          <div className="absolute top-[25%] left-[8%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.3s'}}></div>
          <div className="absolute top-[60%] right-[15%] w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '0.8s'}}></div>
          <div className="absolute bottom-[30%] left-[20%] w-2 h-2 bg-fuchsia-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '1.1s'}}></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 tracking-tight">
              Everything You Need to Excel
            </h2>
            <p className="text-xl text-gray-500 max-w-xl mx-auto">
              A comprehensive platform packed with features to enhance your learning experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon="fa-book-open"
              title="Rich Quiz Library"
              description="Access diverse quizzes across multiple categories and difficulty levels"
              gradient="from-blue-500 to-indigo-600"
              delay={0}
            />
            <FeatureCard
              icon="fa-clock"
              title="Timed Assessments"
              description="Challenge yourself with time-limited quizzes for speed and accuracy"
              gradient="from-purple-500 to-pink-600"
              delay={100}
            />
            <FeatureCard
              icon="fa-trophy"
              title="Leaderboards"
              description="Compete with others and see where you rank globally"
              gradient="from-amber-500 to-orange-600"
              delay={200}
            />
            <FeatureCard
              icon="fa-chart-bar"
              title="Detailed Analytics"
              description="Track progress with comprehensive statistics and insights"
              gradient="from-emerald-500 to-teal-600"
              delay={300}
            />
            <FeatureCard
              icon="fa-shield-alt"
              title="Anti-Cheat System"
              description="Tab-switch detection ensures fair assessments for everyone"
              gradient="from-rose-500 to-red-600"
              delay={400}
            />
            <FeatureCard
              icon="fa-users"
              title="User Management"
              description="Easily manage users, quizzes, and monitor activity"
              gradient="from-cyan-500 to-blue-600"
              delay={500}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-[8%] w-48 h-48 bg-gradient-to-br from-cyan-300/25 to-blue-300/25 rounded-full blur-2xl animate-float" />
          <div className="absolute bottom-10 right-[10%] w-56 h-56 bg-gradient-to-br from-violet-300/25 to-fuchsia-300/25 rounded-full blur-2xl animate-float-slow" style={{animationDelay: '0.8s'}} />
          
          {/* Floating icons */}
          <div className="absolute top-[20%] left-[5%] animate-bounce-soft text-cyan-300/40 text-2xl" style={{animationDelay: '0.4s'}}>
            <i className="fas fa-chart-pie"></i>
          </div>
          <div className="absolute bottom-[25%] right-[6%] animate-float text-fuchsia-300/40 text-xl" style={{animationDelay: '1.2s'}}>
            <i className="fas fa-medal"></i>
          </div>
          
          {/* Sparkles */}
          <div className="absolute top-[30%] right-[20%] w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-[35%] left-[15%] w-2 h-2 bg-violet-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '0.9s'}}></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 rounded-3xl shadow-2xl relative overflow-hidden transform hover:scale-[1.02] transition-transform duration-500">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float"></div>
              <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full blur-2xl animate-float-slow"></div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
              {[
                { value: '10K+', label: 'Active Users', icon: 'fa-users' },
                { value: '500+', label: 'Quizzes Available', icon: 'fa-book' },
                { value: '1M+', label: 'Questions Answered', icon: 'fa-check-double' },
                { value: '95%', label: 'User Satisfaction', icon: 'fa-heart' },
              ].map((stat, i) => (
                <div key={i} className="text-center transform hover:scale-110 transition-transform duration-300">
                  <i className={`fas ${stat.icon} text-white/60 text-3xl mb-4`}></i>
                  <p className="text-4xl sm:text-5xl font-extrabold text-white mb-2">{stat.value}</p>
                  <p className="text-base text-white/80 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient orbs */}
          <div className="absolute top-[15%] left-[5%] w-60 h-60 bg-gradient-to-br from-cyan-200/35 to-teal-200/35 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-[10%] right-[8%] w-72 h-72 bg-gradient-to-br from-violet-200/30 to-fuchsia-200/30 rounded-full blur-3xl animate-float-slow" style={{animationDelay: '1.3s'}} />
          <div className="absolute top-[50%] right-[25%] w-48 h-48 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-2xl animate-float-delay" />
          
          {/* Floating 3D shapes */}
          <div className="absolute top-20 right-[15%] w-7 h-7 animate-float" style={{animationDelay: '0.6s'}}>
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg rotate-[25deg] opacity-45"></div>
          </div>
          <div className="absolute bottom-28 left-[10%] w-9 h-9 animate-bounce-soft" style={{animationDelay: '1.1s'}}>
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg -rotate-12 opacity-50"></div>
          </div>
          <div className="absolute top-[45%] left-[8%] w-6 h-6 animate-float-slow">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-500 shadow-lg opacity-45"></div>
          </div>
          
          {/* Floating icons */}
          <div className="absolute top-[30%] right-[5%] animate-float text-cyan-300/40 text-2xl" style={{animationDelay: '0.4s'}}>
            <i className="fas fa-brain"></i>
          </div>
          <div className="absolute bottom-[40%] left-[4%] animate-bounce-soft text-violet-300/40 text-xl" style={{animationDelay: '0.9s'}}>
            <i className="fas fa-award"></i>
          </div>
          <div className="absolute top-[60%] right-[12%] animate-float-slow text-fuchsia-300/35 text-lg" style={{animationDelay: '1.5s'}}>
            <i className="fas fa-chart-line"></i>
          </div>
          
          {/* Sparkle particles */}
          <div className="absolute top-[22%] left-[20%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '0.2s'}}></div>
          <div className="absolute top-[40%] right-[22%] w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '0.7s'}}></div>
          <div className="absolute bottom-[25%] left-[30%] w-2 h-2 bg-fuchsia-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '1.2s'}}></div>
          <div className="absolute bottom-[45%] right-[35%] w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '0.5s'}}></div>
          
          {/* Decorative SVG lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="howLineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <path d="M0,100 Q250,50 500,100 T1000,100 T1500,100" fill="none" stroke="url(#howLineGrad1)" strokeWidth="2" className="animate-pulse" style={{animationDelay: '0.3s'}} />
            <path d="M0,300 Q200,250 400,300 T800,300 T1200,300" fill="none" stroke="url(#howLineGrad1)" strokeWidth="1.5" className="animate-pulse" style={{animationDelay: '0.9s'}} />
          </svg>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 tracking-tight">
              How It Works
            </h2>
            <p className="text-xl text-gray-500 max-w-xl mx-auto">
              Get started in minutes with our simple three-step process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { num: '01', title: 'Create Account', desc: 'Sign up for free in just a few seconds', icon: 'fa-user-plus' },
              { num: '02', title: 'Browse Quizzes', desc: 'Explore our extensive library of quizzes', icon: 'fa-search' },
              { num: '03', title: 'Start Learning', desc: 'Take quizzes and track your progress', icon: 'fa-graduation-cap' },
            ].map((step, i) => (
              <div key={i} className="bg-white rounded-3xl p-10 text-center shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-2 hover:border-indigo-200">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-indigo-500/30 group-hover:shadow-indigo-500/50 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <i className={`fas ${step.icon} text-white text-2xl`}></i>
                </div>
                <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full">STEP {step.num}</span>
                <h3 className="text-2xl font-bold text-gray-900 mt-5 mb-3">{step.title}</h3>
                <p className="text-lg text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 bg-gradient-to-b from-transparent via-indigo-50/50 to-transparent relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient orbs */}
          <div className="absolute top-[10%] right-[5%] w-56 h-56 bg-gradient-to-br from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl animate-float" style={{animationDelay: '0.5s'}} />
          <div className="absolute bottom-[15%] left-[8%] w-64 h-64 bg-gradient-to-br from-violet-200/30 to-fuchsia-200/30 rounded-full blur-3xl animate-float-slow" style={{animationDelay: '1s'}} />
          <div className="absolute top-[40%] left-[20%] w-40 h-40 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-2xl animate-float-delay" />
          
          {/* Floating shapes */}
          <div className="absolute top-16 left-[12%] w-7 h-7 animate-bounce-soft" style={{animationDelay: '0.3s'}}>
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 shadow-lg rotate-12 opacity-40"></div>
          </div>
          <div className="absolute bottom-20 right-[15%] w-8 h-8 animate-float" style={{animationDelay: '0.8s'}}>
            <div className="w-full h-full rounded-full bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg opacity-45"></div>
          </div>
          <div className="absolute top-[55%] right-[6%] w-6 h-6 animate-float-slow" style={{animationDelay: '1.4s'}}>
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-fuchsia-400 to-pink-500 shadow-lg -rotate-6 opacity-40"></div>
          </div>
          
          {/* Floating icons */}
          <div className="absolute top-[25%] left-[5%] animate-float text-cyan-300/35 text-xl" style={{animationDelay: '0.6s'}}>
            <i className="fas fa-quote-left"></i>
          </div>
          <div className="absolute bottom-[30%] right-[4%] animate-bounce-soft text-violet-300/35 text-xl" style={{animationDelay: '1.1s'}}>
            <i className="fas fa-heart"></i>
          </div>
          <div className="absolute top-[70%] left-[8%] animate-float-slow text-fuchsia-300/30 text-lg" style={{animationDelay: '0.4s'}}>
            <i className="fas fa-star"></i>
          </div>
          
          {/* Sparkles */}
          <div className="absolute top-[18%] left-[25%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '0.4s'}}></div>
          <div className="absolute top-[35%] right-[20%] w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse opacity-45" style={{animationDelay: '0.9s'}}></div>
          <div className="absolute bottom-[40%] left-[35%] w-2 h-2 bg-fuchsia-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '1.3s'}}></div>
          <div className="absolute bottom-[20%] right-[30%] w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse opacity-45" style={{animationDelay: '0.7s'}}></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 tracking-tight">
              Loved by Learners Worldwide
            </h2>
            <p className="text-xl text-gray-500">
              Join thousands who are already learning smarter
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="This platform has completely transformed how I study. The quizzes are engaging and the analytics help me understand my weak areas!"
              author="Sarah Mitchell"
              role="Computer Science Student"
              avatar="S"
            />
            <TestimonialCard
              quote="As an educator, I love how easy it is to create quizzes and track my students' progress. The analytics are simply amazing."
              author="Dr. James Kumar"
              role="University Professor"
              avatar="J"
            />
            <TestimonialCard
              quote="The leaderboard adds a fun competitive element. I've learned so much in just a month of using this platform!"
              author="Alex Thompson"
              role="Software Developer"
              avatar="A"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large gradient orbs */}
          <div className="absolute top-[20%] left-[5%] w-72 h-72 bg-gradient-to-br from-cyan-200/35 to-blue-200/35 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-[10%] right-[8%] w-80 h-80 bg-gradient-to-br from-violet-200/35 to-fuchsia-200/35 rounded-full blur-3xl animate-float-slow" style={{animationDelay: '0.7s'}} />
          <div className="absolute top-[50%] right-[20%] w-56 h-56 bg-gradient-to-br from-pink-200/30 to-rose-200/30 rounded-full blur-2xl animate-float-delay" />
          
          {/* Floating 3D shapes */}
          <div className="absolute top-12 right-[12%] w-10 h-10 animate-float" style={{animationDelay: '0.4s'}}>
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 shadow-xl rotate-[20deg] opacity-50"></div>
          </div>
          <div className="absolute bottom-16 left-[10%] w-8 h-8 animate-bounce-soft" style={{animationDelay: '1s'}}>
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 shadow-xl -rotate-12 opacity-55"></div>
          </div>
          <div className="absolute top-[35%] left-[6%] w-7 h-7 animate-float-slow">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-500 shadow-lg opacity-50"></div>
          </div>
          <div className="absolute bottom-[35%] right-[5%] w-9 h-9 animate-float" style={{animationDelay: '1.5s'}}>
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg rotate-45 opacity-45"></div>
          </div>
          
          {/* Floating icons */}
          <div className="absolute top-[18%] left-[8%] animate-float text-cyan-300/45 text-2xl" style={{animationDelay: '0.3s'}}>
            <i className="fas fa-rocket"></i>
          </div>
          <div className="absolute bottom-[25%] right-[6%] animate-bounce-soft text-violet-300/45 text-xl" style={{animationDelay: '0.8s'}}>
            <i className="fas fa-brain"></i>
          </div>
          <div className="absolute top-[60%] left-[4%] animate-float-slow text-fuchsia-300/40 text-lg" style={{animationDelay: '1.2s'}}>
            <i className="fas fa-award"></i>
          </div>
          <div className="absolute top-[40%] right-[4%] animate-float text-teal-300/40 text-xl" style={{animationDelay: '0.6s'}}>
            <i className="fas fa-chart-line"></i>
          </div>
          
          {/* Sparkle particles */}
          <div className="absolute top-[15%] left-[20%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '0.2s'}}></div>
          <div className="absolute top-[30%] right-[18%] w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '0.6s'}}></div>
          <div className="absolute bottom-[35%] left-[25%] w-2 h-2 bg-fuchsia-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-[20%] right-[25%] w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '0.4s'}}></div>
          <div className="absolute top-[50%] left-[15%] w-2 h-2 bg-amber-400 rounded-full animate-pulse opacity-55" style={{animationDelay: '1.4s'}}></div>
          <div className="absolute top-[70%] right-[12%] w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse opacity-50" style={{animationDelay: '0.9s'}}></div>
          
          {/* SVG decorative lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ctaLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#d946ef" />
              </linearGradient>
            </defs>
            <path d="M-50,80 Q200,30 450,80 T900,80 T1350,80" fill="none" stroke="url(#ctaLineGrad)" strokeWidth="2" className="animate-pulse" style={{animationDelay: '0.5s'}} />
            <path d="M-50,200 Q150,150 350,200 T700,200 T1050,200" fill="none" stroke="url(#ctaLineGrad)" strokeWidth="1.5" className="animate-pulse" style={{animationDelay: '1.1s'}} />
          </svg>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-center p-14 rounded-3xl relative overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            {/* Floating elements */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/5 rounded-full blur-xl animate-float"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-float-slow"></div>
            
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center animate-bounce-soft">
                <i className="fas fa-rocket text-5xl text-white/80"></i>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
                Ready to Start Your Learning Journey?
              </h2>
              <p className="text-xl text-gray-300 max-w-xl mx-auto mb-10">
                Join our growing community of learners and take your knowledge to the next level. It's completely free!
              </p>
              <Link to="/register" className="inline-flex items-center gap-3 bg-white text-gray-900 font-bold py-4 px-10 rounded-2xl text-lg shadow-2xl hover:shadow-white/20 hover:-translate-y-1 transition-all duration-300 group transform hover:scale-105">
                Create Free Account
                <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform duration-300"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14 px-4 sm:px-6 border-t border-gray-200 bg-white/80">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <i className="fas fa-book-open text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-gray-900">QuizMaster</span>
            </div>
            
            <div className="flex items-center gap-10 text-base text-gray-500">
              {['About', 'Features', 'Pricing', 'Contact', 'Privacy'].map((link) => (
                <a key={link} href="#" className="hover:text-indigo-600 transition-colors font-medium">{link}</a>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <a href="#" className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-indigo-100 hover:text-indigo-600 hover:scale-110 transition-all duration-300 text-lg">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-indigo-100 hover:text-indigo-600 hover:scale-110 transition-all duration-300 text-lg">
                <i className="fab fa-github"></i>
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-indigo-100 hover:text-indigo-600 hover:scale-110 transition-all duration-300 text-lg">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
          
          <div className="mt-10 pt-8 border-t border-gray-200 text-center">
            <p className="text-base text-gray-400">
              © {new Date().getFullYear()} QuizMaster. All rights reserved. Made with <i className="fas fa-heart text-red-500 animate-pulse"></i> for learners everywhere.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient, delay = 0 }) {
  return (
    <div 
      className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-2 hover:border-indigo-200"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
        <i className={`fas ${icon} text-white text-2xl`}></i>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-lg text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, role, avatar }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      <div className="flex gap-1.5 mb-5">
        {[...Array(5)].map((_, i) => (
          <i key={i} className="fas fa-star text-amber-400 text-lg"></i>
        ))}
      </div>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed italic">"{quote}"</p>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
          {avatar}
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">{author}</p>
          <p className="text-base text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
}
