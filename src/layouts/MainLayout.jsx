import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarDays,
  DollarSign,
  FileText,
  User,
  Settings,
  Users,
  Building2,
  CheckSquare,
  LogOut,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { logout } from '../redux/slices/authSlice';
import { fetchNotifications, markAllNotificationsRead } from '../redux/slices/notificationSlice';
import logo from '../assets/logo.png';

export const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { list: notifications, unreadCount } = useSelector((state) => state.notifications);

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Sync notifications
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchNotifications(user.id));
    }
  }, [user, dispatch]);

  // Handle dark mode class on document
  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleMarkAllRead = () => {
    if (user?.id) {
      dispatch(markAllNotificationsRead(user.id));
    }
  };

  // Sidebar navigation configuration based on role
  const getNavItems = () => {
    const role = user?.role || 'employee';
    
    // Shared links (all users)
    const items = [
      { path: '/', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/attendance', label: 'My Attendance', icon: CalendarCheck },
      { path: '/leaves', label: 'Leaves Panel', icon: CalendarDays },
      { path: '/salary', label: 'My Salary Slip', icon: DollarSign },
      { path: '/reports', label: 'Daily Work Report', icon: FileText },
    ];

    // Manager / HR Admin approvals
    if (['super-admin', 'admin', 'manager'].includes(role)) {
      items.push({ path: '/admin/attendance-requests', label: 'Clock Requests', icon: CheckSquare });
      items.push({ path: '/admin/departments', label: 'Departments', icon: Building2 });
    }

    // Full Admin operations
    if (['super-admin', 'admin'].includes(role)) {
      items.push({ path: '/admin/employees', label: 'Employees Directory', icon: Users });
      items.push({ path: '/admin/payroll', label: 'Payroll Panel', icon: DollarSign });
    }

    // Shared ending links
    items.push({ path: '/profile', label: 'My Profile', icon: User });
    items.push({ path: '/settings', label: 'System Settings', icon: Settings });

    return items;
  };

  const navItems = getNavItems();

  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  })();

  return (
    <div className="flex min-h-screen bg-bg-app text-text-main transition-colors duration-300">
      
      {/* --- SIDEBAR FOR DESKTOP --- */}
      <motion.aside
        className="hidden md:flex flex-col z-20 sticky top-0 h-screen border-r border-border-custom bg-sidebar-bg glass-panel"
        animate={{ width: isSidebarExpanded ? 260 : 76 }}
        transition={{ duration: 0.3, cubicBezier: [0.4, 0, 0.2, 1] }}
      >
        {/* Brand Logo Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-border-custom">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            
            {isSidebarExpanded && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-display font-bold text-xl text-primary tracking-wide whitespace-nowrap"
              >
                The Clicker India
              </motion.span>
            )}
          </Link>
          {isSidebarExpanded && (
            <button
              onClick={() => setIsSidebarExpanded(false)}
              className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/30 text-text-muted hover:text-primary transition-colors"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Navigation list */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-text-muted hover:bg-primary-light dark:hover:bg-primary-dark/20 hover:text-primary'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-white' : 'group-hover:scale-105 transition-transform'} />
                {isSidebarExpanded && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-medium text-base whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
                {!isSidebarExpanded && (
                  <div className="absolute left-16 bg-secondary text-white text-sm rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 whitespace-nowrap shadow-lg">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer info inside sidebar */}
        <div className="p-3 border-t border-border-custom">
          {isSidebarExpanded ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-primary-light dark:bg-primary-dark/10 border border-primary/10">
                <ShieldCheck size={16} className="text-primary" />
                <span className="text-sm font-semibold capitalize text-primary tracking-wide">
                  {user?.role?.replace('-', ' ')}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors text-base font-medium"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="flex justify-center p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors w-full"
            >
              <LogOut size={20} />
            </button>
          )}
        </div>
      </motion.aside>

      {/* --- SIDEBAR FOR MOBILE --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Dark blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
            />
            {/* Sliding Mobile Sidebar */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-sidebar-bg border-r border-border-custom z-40 p-4 flex flex-col md:hidden glass-panel"
            >
              <div className="flex items-center justify-between pb-4 border-b border-border-custom mb-4">
                <div className="flex items-center gap-3">
                  <img src={logo} alt="The Clicker India Logo" className="h-8 w-8 object-contain" />
                  <span className="font-display font-bold text-xl text-primary">The Clicker India</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary text-white shadow-md'
                          : 'text-text-muted hover:bg-primary-light dark:hover:bg-primary-dark/20 hover:text-primary'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium text-base">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-border-custom mt-4">
                <div className="flex items-center gap-3 mb-3 px-2">
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                    alt="User profile"
                    className="h-10 w-10 rounded-full border border-primary/20 object-cover"
                  />
                  <div>
                    <h4 className="text-base font-semibold">{user?.firstName} {user?.lastName}</h4>
                    <span className="text-sm text-text-muted capitalize">{user?.role}</span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors text-base font-medium"
                >
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* --- RIGHT SIDEBAR NOTIFICATION CENTER --- */}
      <AnimatePresence>
        {isNotificationOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNotificationOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-xs z-30"
            />
            <motion.div
              initial={{ x: 380 }}
              animate={{ x: 0 }}
              exit={{ x: 380 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 right-0 w-full sm:w-96 bg-sidebar-bg border-l border-border-custom z-40 p-4 flex flex-col glass-panel"
            >
              <div className="flex items-center justify-between pb-3 border-b border-border-custom mb-4">
                <div className="flex items-center gap-2">
                  <Bell className="text-primary" size={20} />
                  <h3 className="font-display font-semibold text-lg">Alert Notification Center</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setIsNotificationOpen(false)}
                  className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Notification list */}
              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Bell className="text-text-muted opacity-30 mb-3" size={40} />
                    <p className="text-base text-text-muted">No notifications yet.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3 rounded-xl border text-sm leading-normal transition-all relative ${
                        notif.read
                          ? 'bg-transparent border-border-custom opacity-70'
                          : 'bg-primary-light/50 dark:bg-primary/5 border-primary/10 font-medium'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                            notif.type === 'success'
                              ? 'bg-success/10 text-success'
                              : notif.type === 'danger'
                              ? 'bg-danger/10 text-danger'
                              : 'bg-primary-light dark:bg-primary-dark/40 text-primary'
                          }`}
                        >
                          {notif.title}
                        </span>
                        <span className="text-[10px] text-text-muted">
                          {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-text-main text-sm">{notif.message}</p>
                      {!notif.read && (
                        <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary animate-pulse" />
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-border-custom mt-4">
                <button
                  onClick={handleMarkAllRead}
                  disabled={unreadCount === 0}
                  className="w-full py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Mark All as Read
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- MAIN PAGE WRAPPER --- */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* TOP GLASSMORPHIC NAVBAR */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between px-4 sm:px-6 border-b border-border-custom bg-header-bg backdrop-blur-md">
          {/* Left panel */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary md:hidden"
            >
              <Menu size={22} />
            </button>
            <div className="hidden md:block">
              {!isSidebarExpanded && (
                <button
                  onClick={() => setIsSidebarExpanded(true)}
                  className="p-1.5 rounded-lg hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
            {user && (
              <span className="font-display font-bold text-base sm:text-lg text-text-main ml-1 sm:ml-2">
                {greeting}, <span className="text-primary">{user.firstName}</span>!
              </span>
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-text-muted hover:bg-primary-light dark:hover:bg-primary-dark/20 hover:text-primary transition-all duration-200"
              title="Toggle Theme"
            >
              {darkMode ? <Sun size={20} className="text-amber-500 animate-pulse-slow" /> : <Moon size={20} />}
            </button>

            {/* Notification trigger */}
            <button
              onClick={() => setIsNotificationOpen(true)}
              className="p-2 rounded-lg text-text-muted hover:bg-primary-light dark:hover:bg-primary-dark/20 hover:text-primary transition-all duration-200 relative"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white text-[9px] font-bold ring-2 ring-bg-app animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Vertical Line divider */}
            <div className="h-6 w-px bg-border-custom" />

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 group p-1 rounded-full sm:rounded-lg hover:bg-primary-light dark:hover:bg-primary-dark/20 transition-all"
              >
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                  alt="Avatar"
                  className="h-8 w-8 rounded-full border border-primary/25 object-cover"
                />
                <span className="hidden sm:block text-sm font-semibold text-left max-w-[100px] truncate">
                  {user?.firstName} {user?.lastName}
                </span>
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-20" onClick={() => setIsProfileOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2.5 w-52 rounded-xl bg-sidebar-bg border border-border-custom z-30 p-2 shadow-2xl glass-panel"
                    >
                      <div className="px-3 py-2 border-b border-border-custom mb-1.5 text-sm text-left">
                        <p className="font-semibold text-text-main">{user?.firstName} {user?.lastName}</p>
                        <p className="text-[10px] text-text-muted truncate mt-0.5">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm hover:bg-primary-light dark:hover:bg-primary-dark/20 hover:text-primary transition-colors text-left w-full"
                      >
                        <User size={15} />
                        <span>My Account</span>
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm hover:bg-primary-light dark:hover:bg-primary-dark/20 hover:text-primary transition-colors text-left w-full"
                      >
                        <Settings size={15} />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={() => {
                          setIsProfileOpen(false);
                          handleLogout();
                        }}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm hover:bg-rose-500/10 text-rose-500 transition-colors text-left w-full mt-1 border-t border-border-custom pt-2.5"
                      >
                        <LogOut size={15} />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* CONTAINER FOR MAIN CONTENT AND ROUTING */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {/* Smooth route transition fade */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

    </div>
  );
};

export default MainLayout;
