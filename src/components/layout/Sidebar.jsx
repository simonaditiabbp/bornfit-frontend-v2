import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Dumbbell,
  Calendar,
  UserCheck,
  BarChart3,
  LogOut,
  CalendarCheck,
  Package,
  Award
} from 'lucide-react'
import clsx from 'clsx'

const Sidebar = () => {
  const { user, logout } = useAuth()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      roles: ['admin', 'staff', 'member']
    },
    {
      name: 'Membership',
      path: '/memberships',
      icon: CreditCard,
      roles: ['admin', 'staff', 'member']
    },
    {
      name: 'Membership Plans',
      path: '/memberships/plans',
      icon: Users,
      roles: ['admin', 'staff']
    },
    {
      name: 'Membership Tiers',
      path: '/memberships/tiers',
      icon: Award,
      roles: ['admin']
    },
    {
      name: 'Class Schedule',
      path: '/classes',
      icon: Calendar,
      roles: ['admin', 'staff', 'member']
    },
    {
      name: 'PT Schedule',
      path: '/pt',
      icon: Dumbbell,
      roles: ['admin', 'staff', 'member']
    },
    {
      name: 'My Bookings',
      path: '/bookings',
      icon: CalendarCheck,
      roles: ['member']
    },
    {
      name: 'Check In',
      path: '/checkin',
      icon: UserCheck,
      roles: ['admin', 'staff']
    },
    {
      name: 'Products',
      path: '/products',
      icon: Package,
      roles: ['admin', 'staff']
    },
    {
      name: 'Reports',
      path: '/reports',
      icon: BarChart3,
      roles: ['admin']
    },
  ]

  const filteredMenu = menuItems.filter(item => 
    item.roles.includes(user?.role)
  )

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <Dumbbell className="w-8 h-8 text-primary-600" />
        <span className="ml-3 text-xl font-bold text-gray-900">BornFit</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {filteredMenu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-700 hover:bg-gray-50'
              )
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center mb-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-700 font-semibold">
              {user?.fullName?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </button>
      </div>
    </div>
  )
}

export default Sidebar
