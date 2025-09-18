import { Link, useLocation } from 'wouter';
import { ArrowRightLeft, User, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [location] = useLocation();

  const navItems = [
    { path: '/', label: 'Home', testId: 'nav-home' },
    { path: '/add-item', label: 'Add Item', testId: 'nav-add-item' },
    { path: '/my-listings', label: 'My Listings', testId: 'nav-my-listings' }
  ];

  return (
    <motion.nav 
      className="bg-card border-b border-border sticky top-0 z-50 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" data-testid="logo-link">
              <motion.div 
                className="flex items-center space-x-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRightLeft className="text-primary text-xl" />
                <span className="text-xl font-bold text-primary">BarterHub</span>
              </motion.div>
            </Link>
            <div className="hidden md:flex space-x-6">
              {navItems.map(({ path, label, testId }) => (
                <Link key={path} href={path}>
                  <motion.span
                    className={`cursor-pointer transition-colors ${
                      location === path
                        ? 'text-primary font-medium'
                        : 'text-foreground hover:text-primary'
                    }`}
                    data-testid={testId}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {label}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <motion.button 
              className="hidden sm:flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg btn-animation hover:bg-primary/90"
              data-testid="profile-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <User size={16} />
              <span>Profile</span>
            </motion.button>
            <button className="md:hidden text-foreground" data-testid="mobile-menu">
              <Menu className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
