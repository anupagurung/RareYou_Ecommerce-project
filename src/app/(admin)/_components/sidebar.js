'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Menu,
  X
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);
  const [activePath, setActivePath] = useState('');

  useEffect(() => {
    setActivePath(pathname.replace(/\/$/, ''));
  }, [pathname]);

  const isActive = (href) => activePath.startsWith(href.replace(/\/$/, ''));

  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Product Management', href: '/product-management', icon: Package },
    { name: 'Order Management', href: '/order-management', icon: ShoppingBag },
    { name: 'User Management', href: '/user-management', icon: Users },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-purple-700 text-white p-2 rounded-md shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen bg-white border-r shadow-md transition-all duration-300 ease-in-out 
        ${isOpen ? 'w-56' : 'w-0 md:w-56 overflow-hidden'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo / Title */}
          <div className="p-5 border-b text-center bg-gradient-to-r from-purple-700 to-purple-600 text-white font-semibold text-lg">
            Admin Panel
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {links.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 relative
                  ${isActive(href)
                    ? 'bg-purple-100 text-purple-800 font-semibold border-l-4 border-purple-700'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                  }`}
              >
                <Icon size={18} />
                <span>{name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
