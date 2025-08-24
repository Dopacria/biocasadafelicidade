
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import TabsComponent from './components/TabsComponent';
import Footer from './components/Footer';
import AboutTab from './components/tabs/AboutTab';
import EventsTab from './components/tabs/NetworksTab';
import ContactTab from './components/tabs/ContactTab';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState('events');
    
    const handleTabChange = useCallback((tabId: string) => {
        setActiveTab(tabId);
    }, []);

    const renderTabContent = () => {
        switch (activeTab) {
            case 'about':
                return <AboutTab active={activeTab === 'about'} />;
            case 'events':
                return <EventsTab active={activeTab === 'events'} />;
            case 'contact':
                return <ContactTab active={activeTab === 'contact'} />;
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col min-h-screen text-slate-50">
            <Header />
            <main className="container mx-auto px-4 md:px-6 relative z-10 flex-grow">
                <TabsComponent activeTab={activeTab} onTabChange={handleTabChange} />
                <div className="mt-8 pb-12">
                    {renderTabContent()}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
