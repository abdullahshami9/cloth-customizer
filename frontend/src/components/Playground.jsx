import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const mockCatalog = [
    { _id: '1', name: 'Studio Tee', price: 45.00, category: 'Tops', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUUxHvSBdOI9hHe6W0g3lvUlfoA_rsqsden6m5OdKhmWS7-rLd6l-BXQBBSbjQDQmA3hO4680juR0fASg1gROynshfJa25PhuMfxdGqxU5pTMz5jWDsT2ItK0zCfygfNSlIYecelCG6WgCp5wUU3k8-U1PmpnqIDiD-TT2x_eBEPbxH6TX2ZcZaNOP-p4A-f2R1BtgZsvohE4pVV2vI-HoEdyjVTmFLC_agnMQ8-FkK7_xX0y45YJUVMnLrRwMl-AukyvpWkTAQlTh' },
    { _id: '2', name: 'Atelier Blazer', price: 180.00, category: 'Outerwear', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJulbHEQ4oWwE7zmk9BTsHKkxxiuzB_7IVzqKcFP8faLk3oS_3JFm8rQrLcvNTTygFEwxKfhmIDalj4Q9ZvfaEWVtELC3rOYmYDpZG2IZQiAbebpa4zoNcpLizND4Yb5meqNQ7szbf1jNYh4a7jzpEgtGGGuM1kW8ddWKYaTyDfbfxHX6OlQpQ-nVLG4AkxIuVzuiGuQ3CtopUVuMG4Sc5-GM8aZMZp4ZcTNns9HOlpREvNWMhs-JcGKcqjDoXnK_c8SHHix8QvyJO' },
    { _id: '3', name: 'Noir Silk Shirt', price: 120.00, category: 'Tops', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtQZF9SFdwFRFboPM3Dlaq82IQXO07GuMS0tgwJG6doqZOIrgeNE-ACGoXjWJRh_WIn38K3nkmpLt7cchkxm-SddAVxktG7I-vhrzhjiCpdKf2J8uJu3HQGcxHkuOTrltkY7BLmMNZpz0ysFNh1OPJ11tOl66E6i3NDAjsFfpYB8qURKWCwn-MvY6LvJA8VWeII6O9V_twUR5sFfSY9x8V113uqSmD4wXL_daNQYX5IHa2GLzcdkFzMrnoMFI1LPxlHCndY2vCC9oN' },
    { _id: '4', name: 'Tailored Slacks', price: 110.00, category: 'Bottoms', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpzB81NnVYc4s2jqDY_wyf4w-DCwnFRy35snZP_xnnFuNknWU5I0HjMAuOYxwKUZccbTcRZBhK94sSqYcPCo8CCYYx4ku1EKh0PQ_3eUMHp-9qpT3bhp3PdAROorlYP6KcgrYmt2qFTpW8SpjalJfMuCUntE1Rke9SmuRVihrdJVfTS4JblqMfMYnc3NJwKaDiyszkyc9UgljqcFiPKlUP4sZeinEfPX6690SUWs7e0AYbltWWUiBGIZLgcvYyaWdaeh8IoJRJKt-2' } // Using trouser image for mock
];

const Playground = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [outfit, setOutfit] = useState([]);
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            setUser(JSON.parse(userStr));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const addToOutfit = (item) => {
        if (!outfit.find(i => i._id === item._id)) {
            setOutfit([...outfit, item]);
        }
    };

    const removeFromOutfit = (itemId) => {
        setOutfit(outfit.filter(i => i._id !== itemId));
    };

    const handleCreateAvatar = async () => {
        setIsGenerating(true);
        try {
            const token = localStorage.getItem('token');
            const itemIds = outfit.map(item => item._id);

            const res = await axios.post('http://localhost:5000/api/avatars/generate', { outfitItemIds: itemIds }, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            // Update credits in local storage
            const updatedUser = { ...user, credits: res.data.creditsRemaining };
            localStorage.setItem('user', JSON.stringify(updatedUser));

            // Redirect to avatar view
            navigate('/avatar');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to generate avatar');
            setIsGenerating(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        window.location.reload();
    };

    if (!user) return <div>Loading...</div>;

    const subtotal = outfit.reduce((sum, item) => sum + item.price, 0);

    const hasRequiredData = user.measurements && user.measurements.height && user.selfieUrl;
    const canGenerate = hasRequiredData && user.credits > 0;

    return (
        <div className="bg-surface text-on-surface h-screen flex flex-col overflow-hidden">
            {/* TopAppBar Shell */}
            <header className="bg-white/80 backdrop-blur-xl docked full-width top-0 sticky z-50 transition-all duration-300 ease-out font-['Plus_Jakarta_Sans'] tracking-tight border-b border-surface-container">
                <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="text-xl font-bold tracking-tighter text-slate-900">TailoredCanvas</span>
                        <nav className="hidden md:flex gap-6 items-center">
                            <a className="text-slate-500 hover:text-slate-900 transition-colors" href="#">Catalog</a>
                            <a className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1" href="#">Playground</a>
                            <a className="text-slate-500 hover:text-slate-900 transition-colors" href="#">Studio</a>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleCreateAvatar}
                            disabled={!canGenerate || isGenerating}
                            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${canGenerate ? 'bg-gradient-to-br from-primary to-primary-container text-on-primary active:scale-95' : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'}`}
                        >
                            <span className="material-symbols-outlined text-[18px]">accessibility_new</span>
                            {isGenerating ? 'Generating...' : 'Create 3D Avatar'}
                        </button>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container rounded-full">
                            <span className="material-symbols-outlined text-blue-700 text-[18px]">account_balance_wallet</span>
                            <span className="text-sm font-bold text-on-surface-variant">Credits: {user.credits}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button onClick={handleLogout} className="p-2 hover:bg-slate-100 rounded-lg text-on-surface-variant transition-all active:scale-95">
                                <span className="material-symbols-outlined">logout</span>
                            </button>
                            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white ring-1 ring-surface-container-highest cursor-pointer" onClick={() => navigate('/onboarding')}>
                                <img alt="Profile" className="w-full h-full object-cover" src={user.selfieUrl || "https://via.placeholder.com/150"} />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex flex-1 overflow-hidden">
                {/* SideNavBar (Left Catalog) */}
                <aside className="w-80 bg-slate-50 flex flex-col h-full z-40 transition-all duration-200 ease-in-out border-r border-surface-container-highest">
                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
                                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>checkroom</span>
                            </div>
                            <div>
                                <h2 className="font-bold text-on-surface tracking-tight">Wardrobe</h2>
                                <p className="text-xs text-on-surface-variant">{mockCatalog.length} Items Available</p>
                            </div>
                        </div>

                        {/* Category Pills */}
                        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                            {['All', 'Tops', 'Bottoms', 'Outerwear'].map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setCategoryFilter(cat)}
                                    className={`px-4 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors ${categoryFilter === cat ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3 overflow-y-auto flex-1 pr-2">
                            {mockCatalog.filter(item => categoryFilter === 'All' || item.category === categoryFilter).map(item => (
                                <div key={item._id} className="group relative">
                                    <div className="aspect-[3/4] bg-surface-container-lowest rounded-xl overflow-hidden mb-2 relative transition-all duration-300 group-hover:translate-y-[-4px] group-hover:shadow-lg group-hover:shadow-primary/5 border border-surface-container">
                                        <img className="w-full h-full object-cover" src={item.imageUrl} alt={item.name} />
                                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => addToOutfit(item)} className="w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                                <span className="material-symbols-outlined text-[18px]">add</span>
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-xs font-semibold px-1">{item.name}</p>
                                    <p className="text-[10px] text-on-surface-variant px-1">${item.price.toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Workspace Canvas */}
                <section className="flex-1 relative canvas-bg-dots overflow-hidden flex items-center justify-center bg-surface-container-low">
                    {/* Drag & Drop Area (Simplified Click representation) */}
                    <div className="w-[500px] h-[700px] bg-white rounded-[40px] shadow-2xl shadow-blue-900/5 relative flex flex-col items-center justify-center border border-surface-container overflow-hidden">

                        {outfit.length === 0 ? (
                            <div className="flex flex-col items-center opacity-40 transition-opacity">
                                <span className="material-symbols-outlined text-[120px] font-thin text-slate-300">man</span>
                                <p className="text-sm font-medium text-slate-400 mt-4">Click + on items to add to canvas</p>
                            </div>
                        ) : (
                            <div className="relative w-full h-full p-8 flex flex-col gap-4 items-center justify-center">
                                {outfit.map((item, index) => (
                                    <div key={item._id} className={`w-48 aspect-[3/4] bg-white rounded-2xl shadow-xl p-2 border border-surface-container z-${10 + index} transform transition-all hover:scale-105 ${index % 2 === 0 ? 'rotate-[-4deg] -ml-20' : 'rotate-[6deg] ml-20 -mt-20'}`}>
                                        <img className="w-full h-full object-cover rounded-xl" src={item.imageUrl} alt={item.name} />
                                        <button onClick={() => removeFromOutfit(item._id)} className="absolute -top-2 -right-2 bg-error text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md hover:bg-error-dim">
                                            <span className="material-symbols-outlined text-[14px]">close</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Right Detail Panel */}
                <aside className="w-96 bg-white border-l border-surface-container-low p-8 flex flex-col gap-8 overflow-y-auto">
                    <div>
                        <h3 className="text-xl font-bold tracking-tight mb-1">Outfit Composition</h3>
                        <p className="text-sm text-on-surface-variant">Review your bespoke selection</p>
                    </div>

                    {/* Items List */}
                    <div className="space-y-4 flex-1">
                        {outfit.map(item => (
                            <div key={item._id} className="bg-surface-container-low rounded-2xl p-4 flex gap-4 items-center">
                                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                                    <img className="w-full h-full object-cover" src={item.imageUrl} alt={item.name} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold">{item.name}</p>
                                    <p className="text-xs text-on-surface-variant">{item.category}</p>
                                </div>
                                <p className="text-sm font-bold">${item.price.toFixed(2)}</p>
                                <button onClick={() => removeFromOutfit(item._id)} className="text-on-surface-variant hover:text-error transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">delete</span>
                                </button>
                            </div>
                        ))}
                        {outfit.length === 0 && (
                            <p className="text-sm text-on-surface-variant text-center mt-10">No items selected.</p>
                        )}
                    </div>

                    <div className="mt-auto space-y-6">
                        {/* Total Section */}
                        <div className="pt-6 border-t border-surface-variant">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-lg font-bold">Total Value</span>
                                <span className="text-lg font-bold text-primary">${subtotal.toFixed(2)}</span>
                            </div>

                            {!hasRequiredData && (
                                <div className="bg-error-container/20 p-4 rounded-2xl flex items-start gap-3 mb-6">
                                    <span className="material-symbols-outlined text-error mt-0.5">warning</span>
                                    <div>
                                        <p className="text-xs font-semibold text-error">Missing Profile Data</p>
                                        <p className="text-[10px] text-error mt-0.5">Please complete measurements and upload a selfie to generate 3D avatars.</p>
                                        <button onClick={() => navigate('/onboarding')} className="mt-2 text-xs font-bold text-error underline">Complete Profile</button>
                                    </div>
                                </div>
                            )}

                            {hasRequiredData && (
                                <div className={`p-4 rounded-2xl flex items-start gap-3 mb-6 ${user.credits > 0 ? 'bg-blue-50' : 'bg-surface-container-high'}`}>
                                    <span className={`material-symbols-outlined mt-0.5 ${user.credits > 0 ? 'text-blue-600' : 'text-on-surface-variant'}`}>info</span>
                                    <div>
                                        <p className={`text-xs font-semibold ${user.credits > 0 ? 'text-blue-900' : 'text-on-surface'}`}>Credit Balance: {user.credits}</p>
                                        <p className={`text-[10px] mt-0.5 ${user.credits > 0 ? 'text-blue-700' : 'text-on-surface-variant'}`}>
                                            {user.credits > 0 ? 'You have enough credits to generate a 3D avatar.' : 'You need to top up to generate avatars.'}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default Playground;
