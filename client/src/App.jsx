import React from 'react';
import { SalonProvider, useSalon } from './context/SalonContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { StylistDirectory } from './components/StylistDirectory';
import { StylistProfileModal } from './components/StylistProfileModal';
import { BookingWizard } from './components/BookingWizard';
import { QueueManager } from './components/QueueManager';
import { CustomerDashboard } from './components/CustomerDashboard';
import { BridalAndHomeService } from './components/BridalAndHomeService';
import { StaffDashboard } from './components/StaffDashboard';
import { ReceptionDashboard } from './components/ReceptionDashboard';
import { AdminErpDashboard } from './components/AdminErpDashboard';
import { ECommerceStore } from './components/ECommerceStore';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { DatabaseSchemaViewer } from './components/DatabaseSchemaViewer';

const MainAppContent = () => {
  const { activeRole, activeTab } = useSalon();

  return (
    <div className="min-h-screen flex flex-col bg-dark-900 text-gray-100">
      <Navbar />

      <main className="flex-grow">
        {/* CUSTOMER PORTAL VIEWS */}
        {activeRole === 'customer' && (
          <>
            {activeTab === 'home' && (
              <>
                <Hero />
                <ServiceCatalog />
                <StylistDirectory />
                <BeforeAfterSlider />
                <ReviewsAndFaq />
              </>
            )}

            {activeTab === 'services' && <ServiceCatalog />}
            {activeTab === 'stylists' && <StylistDirectory />}
            {activeTab === 'booking' && <BookingWizard />}
            {activeTab === 'queue' && <QueueManager />}
            {activeTab === 'dashboard' && <CustomerDashboard />}
            {activeTab === 'bridal' && <BridalAndHomeService />}
            {activeTab === 'ecommerce' && <ECommerceStore />}
          </>
        )}

        {/* RECEPTION PORTAL VIEW */}
        {activeRole === 'reception' && <ReceptionDashboard />}

        {/* STYLIST PORTAL VIEW */}
        {activeRole === 'stylist' && <StaffDashboard />}

        {/* ADMIN ERP VIEW */}
        {activeRole === 'admin' && <AdminErpDashboard />}
      </main>

      <ServiceDetailModal />
      <StylistProfileModal />
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <SalonProvider>
      <MainAppContent />
    </SalonProvider>
  );
}

export default App;
