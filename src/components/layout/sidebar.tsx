'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users,
  ClipboardCheck,
  Settings,
  X,
  ChartColumn,
  UtensilsCrossed,
  UserCog,
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onToggle?: () => void;
  user?: any;
}

export default function Sidebar({ isOpen = true, onToggle, user }: SidebarProps) {
  const pathname = usePathname();

  const baseMenuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Employees', icon: Users, href: '/employees' },
    { name: 'Orders', icon: ClipboardCheck, href: '/attendance' },
    { name: 'Reports', icon: ChartColumn, href: '/reports' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ];

  // Add Admin Management only for SuperAdmin
  const menuItems = [
    ...baseMenuItems,
    ...(user?.role === 'SUPERADMIN' 
      ? [{ name: 'Admin Management', icon: UserCog, href: '/addadmin' }] 
      : [])
  ];

  // Function to check if a menu item is active
  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard' || pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30
          w-50 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          shadow-xl lg:shadow-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        <div className="h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 min-w-0">
              <UtensilsCrossed className="w-5 h-5 text-gray-600 flex-shrink-0" />
              <span className="text-lg font-bold text-gray-800 truncate">
                Canteen Admin
              </span>
            </Link>
            
            {/* Close button - Only visible on mobile */}
            <button
              onClick={onToggle}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* User Info Section */}
          {user && (
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                  user.role === 'SUPERADMIN' 
                    ? 'bg-gradient-to-br from-purple-500 to-purple-600' 
                    : user.role === 'ADMIN'
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                    : 'bg-gradient-to-br from-green-500 to-green-600'
                }`}>
                  <span className="text-xs font-semibold text-white">
                    {user.role === 'SUPERADMIN' ? 'SA' : user.role === 'ADMIN' ? 'AD' : 'EM'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 capitalize truncate">
                    {user.role?.toLowerCase()}
                    {user.email && ` • ${user.email}`}
                    {user.employeeId && ` • ${user.employeeId}`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Sidebar Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                const active = isActive(item.href);

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (window.innerWidth < 1024 && onToggle) {
                          onToggle();
                        }
                      }}
                      className={`
                        group relative flex items-center gap-3 px-3 py-2.5
                        text-sm font-medium rounded-lg
                        transition-all duration-200
                        ${active 
                          ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                          : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }
                      `}
                    >
                      <span className={`
                        flex items-center justify-center flex-shrink-0
                        transition-colors duration-200
                        ${active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}
                      `}>
                        <IconComponent 
                          className="w-5 h-5" 
                          strokeWidth={active ? 2.5 : 2}
                        />
                      </span>

                      <span className="truncate">
                        {item.name}
                      </span>

                      {active && (
                        <span className="ml-auto w-2 h-2 rounded-full bg-blue-600" />
                      )}

                      {item.name === 'Admin Management' && (
                        <span className="ml-auto px-1.5 py-0.5 text-xs bg-purple-100 text-purple-800 rounded-full border border-purple-200">
                          Super
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}