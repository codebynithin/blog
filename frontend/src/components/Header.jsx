import React, { useState } from 'react';
import LoginOverlay from './LoginOverlay';
import { LogOut, LogIn, User } from 'lucide-react';
import PropTypes from 'prop-types';

const Header = ({ user, onLoginSuccess, onLogout }) => {
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="bg-gray-800 text-white flex justify-between items-center p-4">
      <div className="text-2xl font-bold">Blog By Nithin</div>
      <nav>
        <ul className="flex gap-4">
          <li>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!isDropdownOpen)}
                  className="hover:underline"
                >
                  Welcome, {user.name}
                </button>
                {isDropdownOpen && (
                  <div
                    className="fixed inset-0 bg-black bg-opacity-0 top-9 right-6 z-50"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 text-black">
                      <button className="flex items-center justify-between gap-2 w-full px-4 py-2 text-sm hover:bg-gray-100">
                        <span>Profile</span>
                        <User className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          onLogout();
                          setDropdownOpen(false);
                        }}
                        className="flex items-center justify-between gap-2 w-full px-4 py-2 text-sm hover:bg-gray-100"
                      >
                        <span>Logout</span>
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setLoginOpen(true)}
                className="flex items-center justify-between gap-2 hover:underline"
              >
                <span>Login</span>
                <LogIn className="w-4 h-4" />
              </button>
            )}
          </li>
        </ul>
      </nav>
      {isLoginOpen && (
        <LoginOverlay
          onClose={() => setLoginOpen(false)}
          onLoginSuccess={onLoginSuccess}
        />
      )}
    </header>
  );
};

Header.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }),
  onLoginSuccess: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
};

Header.defaultProps = {
  user: null,
};

export default Header;
