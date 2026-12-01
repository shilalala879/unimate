import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { ToastContainer } from '../common/ToastContainer';
import { GlobalSearchModal } from '../modals/GlobalSearchModal';
import { EmergencyModal } from '../modals/EmergencyModal';
import { NotificationCenter } from '../modals/NotificationCenter';
import { AiAssistantDrawer } from '../modals/AiAssistantDrawer';
import { useApp } from '../../context/AppContext';

export const AppLayout: React.FC = () => {
  const { activeModal, setActiveModal } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAE4FF] via-[#F3EEFF] to-[#E4DAFF] dark:from-[#131026] dark:via-[#1B1636] dark:to-[#15112B] flex flex-col antialiased text-[#202044] dark:text-[#EAE4FF] transition-colors relative overflow-x-hidden selection:bg-[#7655D9] selection:text-white">
      {/* Subtle Ambient Lavender Dream Illumination */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#B9A5F5]/35 dark:bg-[#7655D9]/20 blur-3xl" />
        <div className="absolute top-[18%] right-[-6rem] w-[24rem] h-[24rem] rounded-full bg-white/55 dark:bg-[#B9A5F5]/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-[30rem] h-[24rem] rounded-full bg-[#7655D9]/12 dark:bg-[#7655D9]/15 blur-3xl" />
      </div>

      <div className="flex-1 flex w-full relative z-10">
        {/* Desktop Sidebar & Mobile Drawer */}
        <Sidebar
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar onToggleMobileMenu={() => setIsMobileMenuOpen(true)} />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28 sm:pb-32 lg:pb-10">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <MobileNav />

      {/* Modals & Overlays */}
      <GlobalSearchModal
        isOpen={activeModal === 'search'}
        onClose={() => setActiveModal(null)}
      />

      <EmergencyModal
        isOpen={activeModal === 'emergency'}
        onClose={() => setActiveModal(null)}
      />

      <NotificationCenter
        isOpen={activeModal === 'notifications'}
        onClose={() => setActiveModal(null)}
      />

      <AiAssistantDrawer
        isOpen={activeModal === 'ai'}
        onClose={() => setActiveModal(null)}
      />

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};
