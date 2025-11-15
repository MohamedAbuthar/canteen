'use client';

import React from 'react';
import { PanelLeft, LogOut, UtensilsCrossed } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
  sidebarOpen?: boolean;
  isDesktop?: boolean;
  isMounted?: boolean;
  user?: any;
  logout?: () => void;
}

export default function Header({ 
  onMenuClick, 
  sidebarOpen = false, 
  isDesktop = false, 
  isMounted = false,
  user,
  logout 
}: HeaderProps) {
  return (
    <header 
      className="fixed top-0 right-0 w-full h-16 bg-white/60 backdrop-blur-md border-b border-gray-200 z-10 transition-all duration-300"
      style={{
        left: isMounted && isDesktop && sidebarOpen ? '192px' : '0',
      }}
    >
      <div className="h-full flex items-center justify-between px-2 sm:px-4 gap-2">
        {/* Left Section */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <button
            onClick={onMenuClick}
            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-md transition-colors flex-shrink-0"
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5 text-[#357C99] flex-shrink-0" />
            <h1 className="text-xl font-bold text-gray-800 truncate">
              Canteen Management System
            </h1>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-shrink-0">
          {/* User Info */}
          {user && (
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700">
              <span className="font-medium capitalize">{user.role?.toLowerCase()}</span>
              <span className="text-gray-400">|</span>
              <span>{user.name}</span>
            </div>
          )}

          {/* Logout Button */}
          <button 
            onClick={logout}
            className="flex items-center gap-1.5 p-1.5 sm:p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-600"
            aria-label="Logout"
            title="Logout"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden lg:inline text-xs sm:text-sm">
              Logout
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}