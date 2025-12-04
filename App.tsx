import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { CareRequestForm } from './components/CareRequestForm';
import { ConsultationChat } from './components/ConsultationChat';
import { Button } from './components/Button';
import { FEATURES } from './constants';
import { AppView } from './types';
import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderContent = () => {
    switch (currentView) {
      case AppView.SPECIALIZED_CARE:
        return <CareRequestForm type="SPECIALIZED" onBack={() => setCurrentView(AppView.HOME)} />;
      case AppView.CHILDCARE:
        return <CareRequestForm type="STANDARD" onBack={() => setCurrentView(AppView.HOME)} />;
      case AppView.CONSULTING:
        return <ConsultationChat />;
      case AppView.HOME:
      default:
        return (
          <div className="space-y-16 pb-12">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-white rounded-3xl shadow-sm border border-slate-100">
               <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-teal-50 rounded-full blur-3xl opacity-50"></div>
               <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-rose-50 rounded-full blur-3xl opacity-50"></div>
               
              <div className="relative z-10 px-8 py-16 md:py-24 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                  Empowering Families with <span className="text-teal-600">Care & Confidence</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Care Connect bridges the gap between busy parents and quality care. Whether you need specialized support, reliable babysitting, or expert parenting advice, we are here for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={() => setCurrentView(AppView.CONSULTING)} className="!px-8 !py-4 text-lg">
                    Start AI Consultation
                  </Button>
                  <Button onClick={() => setCurrentView(AppView.SPECIALIZED_CARE)} variant="outline" className="!px-8 !py-4 text-lg">
                    Find Specialized Care
                  </Button>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-0">
              {FEATURES.map((feature) => (
                <div 
                  key={feature.id}
                  className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full cursor-pointer"
                  onClick={() => setCurrentView(feature.view)}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-teal-600 font-semibold group-hover:gap-2 transition-all">
                    Explore Service <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-slate-900">Why Choose Care Connect?</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center">
                    <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-teal-600">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Verified Professionals</h3>
                    <p className="text-sm text-slate-600">All caregivers undergo rigorous background checks and certification verification.</p>
                </div>
                <div className="flex flex-col items-center text-center">
                    <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-rose-500">
                        <Star className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Specialized Expertise</h3>
                    <p className="text-sm text-slate-600">Dedicated staff trained specifically for ASD and other developmental needs.</p>
                </div>
                <div className="flex flex-col items-center text-center">
                    <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-indigo-500">
                        <Clock className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Instant Guidance</h3>
                    <p className="text-sm text-slate-600">24/7 access to AI-driven consultation for immediate parenting support.</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="transition-all duration-300 ease-in-out">
            {renderContent()}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
          <p className="mb-2 font-medium">Care Connect &copy; {new Date().getFullYear()}</p>
          <p className="text-sm">Supporting families, one connection at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;