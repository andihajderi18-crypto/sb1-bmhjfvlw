import { useState } from 'react';
import { ShoppingBag, Plus, MessageCircle, User, Heart, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './auth/AuthModal';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const { user, profile, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAuthClick = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleSignOut = async () => {
    await signOut();
    onNavigate('home');
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <button
                onClick={() => onNavigate('home')}
                className="flex items-center gap-2 group"
              >
                <div className="bg-gradient-to-br from-orange-500 to-pink-500 p-2 rounded-xl group-hover:scale-110 transition">
                  <ShoppingBag className="text-white" size={24} />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                  ShiteKtu
                </span>
              </button>

              <nav className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => onNavigate('marketplace')}
                  className={`font-medium transition ${
                    currentPage === 'marketplace'
                      ? 'text-orange-500'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Browse
                </button>
                {user && (
                  <>
                    <button
                      onClick={() => onNavigate('favorites')}
                      className={`font-medium transition ${
                        currentPage === 'favorites'
                          ? 'text-orange-500'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Favorites
                    </button>
                    <button
                      onClick={() => onNavigate('messages')}
                      className={`font-medium transition ${
                        currentPage === 'messages'
                          ? 'text-orange-500'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Messages
                    </button>
                  </>
                )}
              </nav>
            </div>

            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => onNavigate('create')}
                    className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition flex items-center gap-2"
                  >
                    <Plus size={20} />
                    Sell Item
                  </button>
                  <button
                    onClick={() => onNavigate('profile')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    <User size={20} />
                    <span>{profile?.username}</span>
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600"
                  >
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleAuthClick('signin')}
                    className="px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleAuthClick('signup')}
                    className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => {
                  onNavigate('marketplace');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 transition"
              >
                Browse
              </button>
              {user ? (
                <>
                  <button
                    onClick={() => {
                      onNavigate('favorites');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    Favorites
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('messages');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    Messages
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('create');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium"
                  >
                    Sell Item
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('profile');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    Profile ({profile?.username})
                  </button>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 transition text-red-600"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      handleAuthClick('signin');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      handleAuthClick('signup');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </>
  );
}
