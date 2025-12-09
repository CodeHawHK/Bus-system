import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Home, Bell, LogOut, Users, Bus, UserCog, LayoutDashboard, Route as RouteIcon, ShieldAlert, Camera, Upload, GraduationCap } from 'lucide-react';
import { Role } from '../types';
import Logo from './Logo';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [userAvatars, setUserAvatars] = useState<Record<string, string>>({});
  
  const navigate = useNavigate();
  const location = useLocation();
  
  const getCurrentRole = (): Role => {
      if (location.pathname.startsWith('/admin')) return 'admin';
      if (location.pathname.startsWith('/driver')) return 'driver';
      return 'parent';
  };

  const role = getCurrentRole();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = () => {
    navigate('/login');
  };

  // Menu Definitions
  const parentItems = [
    { label: 'Dashboard', icon: <Home size={20} />, path: '/dashboard' },
    { label: 'Notifications', icon: <Bell size={20} />, path: '/notifications' },
  ];

  const adminItems = [
    { label: 'Monitor', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
    { label: 'Students', icon: <GraduationCap size={20} />, path: '/admin/students' },
    { label: 'Drivers', icon: <UserCog size={20} />, path: '/admin/drivers' },
    { label: 'Parents', icon: <Users size={20} />, path: '/admin/parents' },
    { label: 'Fleet & Routes', icon: <Bus size={20} />, path: '/admin/fleet' },
  ];

  const driverItems = [
    { label: 'My Route', icon: <RouteIcon size={20} />, path: '/driver/dashboard' },
    { label: 'Notifications', icon: <Bell size={20} />, path: '/notifications' },
  ];

  const getMenuItems = () => {
      switch(role) {
          case 'admin': return adminItems;
          case 'driver': return driverItems;
          default: return parentItems;
      }
  };

  const getUserBaseProfile = () => {
      switch(role) {
          case 'admin': return { name: 'School Admin', role: 'Administrator', defaultImg: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin&backgroundColor=b6e3f4' };
          case 'driver': return { name: 'Manjunath', role: 'Bus Driver', defaultImg: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Manju&backgroundColor=b6e3f4' };
          default: return { name: 'Ravi Kumar', role: 'Parent', defaultImg: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi&backgroundColor=b6e3f4' };
      }
  };

  const baseProfile = getUserBaseProfile();
  const currentProfileImage = userAvatars[role] || baseProfile.defaultImg;
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const url = URL.createObjectURL(file);
        setUserAvatars(prev => ({ ...prev, [role]: url }));
        setIsProfileModalOpen(false);
    }
  };

  const handleGenderSelect = (gender: 'male' | 'female') => {
      // Improved seeds and styling for better avatars
      const seed = gender === 'male' ? 'Felix' : 'Aneka'; 
      const url = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black`;
      setUserAvatars(prev => ({ ...prev, [role]: url }));
      setIsProfileModalOpen(false);
  };

  const getPageTitle = () => {
    if (location.pathname.includes('/admin/dashboard')) return 'School Monitor';
    if (location.pathname.includes('/admin/students')) return 'Students';
    if (location.pathname.includes('/admin/drivers')) return 'Drivers';
    if (location.pathname.includes('/admin/parents')) return 'Parents';
    if (location.pathname.includes('/admin/fleet')) return 'Fleet';
    if (location.pathname.includes('/driver/dashboard')) return 'My Trip';
    if (location.pathname.includes('dashboard')) return 'My Children';
    if (location.pathname.includes('map')) return 'Live Tracking';
    if (location.pathname.includes('status')) return 'Trip Status';
    if (location.pathname.includes('notifications')) return 'Alerts';
    return 'Bus In Time';
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 shadow-sm md:hidden">
        <div className="flex items-center gap-3">
          <button onClick={toggleSidebar} className="p-2 -ml-2 text-[#16A34A] rounded-lg hover:bg-gray-100">
            <Menu size={24} />
          </button>
          <h1 className="text-lg font-black text-slate-900 uppercase tracking-tight">{getPageTitle()}</h1>
        </div>
        <button onClick={() => setIsProfileModalOpen(true)} className="w-8 h-8 overflow-hidden border border-gray-200 rounded-full bg-white relative">
             <img src={currentProfileImage} alt="Profile" className="w-full h-full object-cover" />
        </button>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar - WHITE BACKGROUND */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white text-slate-900 border-r border-gray-200 shadow-2xl transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:shadow-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-center pt-8 pb-6 border-b border-gray-100">
             <Logo className="w-36 h-36 sm:w-40 sm:h-40 shadow-sm" />
             <button onClick={closeSidebar} className="absolute top-4 right-4 text-gray-400 md:hidden hover:text-slate-900">
              <X size={24} />
            </button>
          </div>

          {/* User Profile Summary */}
          <div className="px-6 py-6 border-b border-gray-100 bg-white">
            <div className="flex items-center gap-3">
              <div 
                className="relative group cursor-pointer"
                onClick={() => setIsProfileModalOpen(true)}
              >
                  <img 
                    src={currentProfileImage} 
                    alt="Profile" 
                    className="w-10 h-10 border-2 border-white shadow-sm rounded-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera size={16} className="text-white" />
                  </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate text-slate-900">{baseProfile.name}</p>
                <p className="text-xs truncate text-[#16A34A] font-bold uppercase tracking-wide">{baseProfile.role}</p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Main Menu</p>
            {getMenuItems().map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#16A34A] text-white shadow-lg shadow-[#16A34A]/20'
                      : 'text-slate-500 hover:bg-[#16A34A]/10 hover:text-[#16A34A]'
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}

            {role === 'driver' && (
                <div className="mt-8 px-4">
                    <button className="w-full flex items-center justify-center gap-2 bg-red-600 text-white p-4 rounded-xl font-bold hover:bg-red-700 shadow-lg active:scale-95 transition-all animate-pulse">
                        <ShieldAlert size={20} />
                        SOS EMERGENCY
                    </button>
                </div>
            )}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <button 
              onClick={handleLogout}
              className="flex items-center justify-center w-full gap-2 px-4 py-3 text-sm font-bold text-slate-500 transition-colors rounded-xl hover:bg-gray-50 hover:text-red-600"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden overflow-y-auto pt-14 md:pt-0 bg-gray-50">
         {/* Desktop Header */}
         <div className="hidden px-8 py-6 md:block bg-white border-b border-gray-200 mb-6 sticky top-0 z-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{getPageTitle()}</h1>
                    <p className="text-gray-500 font-medium text-sm">Real-time School Bus Tracking System</p>
                </div>
                <div className="flex gap-4 items-center">
                     <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        System Online
                     </div>
                     <button className="p-2 text-slate-600 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors relative shadow-sm">
                        <Bell size={20}/>
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                     </button>
                </div>
            </div>
         </div>
         
        <div className="px-4 pb-10 md:px-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Edit Profile Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-yellow-400 px-6 py-4 flex justify-between items-center border-b-2 border-black">
                    <h3 className="font-black text-black uppercase">Edit Profile Photo</h3>
                    <button onClick={() => setIsProfileModalOpen(false)} className="text-black hover:bg-white/20 p-1 rounded">✕</button>
                </div>
                
                <div className="p-6">
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 text-center">Select Avatar</p>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <button 
                            onClick={() => handleGenderSelect('male')}
                            className="flex flex-col items-center gap-3 p-4 rounded-xl border-2 border-slate-100 hover:border-yellow-400 hover:bg-yellow-50 transition-all group bg-white"
                        >
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black" alt="Male" className="w-16 h-16 rounded-full group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-slate-700 group-hover:text-black">Male</span>
                        </button>
                        <button 
                             onClick={() => handleGenderSelect('female')}
                             className="flex flex-col items-center gap-3 p-4 rounded-xl border-2 border-slate-100 hover:border-yellow-400 hover:bg-yellow-50 transition-all group bg-white"
                        >
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=b6e3f4&clothing=graphicShirt&clothingColor=black" alt="Female" className="w-16 h-16 rounded-full group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-slate-700 group-hover:text-black">Female</span>
                        </button>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-slate-400 font-bold tracking-wider">Or</span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer hover:bg-slate-50 hover:border-black transition-colors bg-white">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <Upload className="w-6 h-6 mb-2 text-slate-400" />
                                <p className="text-sm font-bold text-slate-500">Click to upload photo</p>
                            </div>
                            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                        </label>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}