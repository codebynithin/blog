import React from 'react';
const Header = () => {
  return (
    <header className="bg-gray-800 text-white flex justify-between items-center py-4 px-8">
      <div className="text-2xl font-bold">Blog By Nithin</div>
      <nav>
        <ul className="flex gap-4">
          <li>
            <a href="/" className="hover:underline">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:underline">
              About
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:underline">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
