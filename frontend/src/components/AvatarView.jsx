import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AvatarView = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [latestAvatar, setLatestAvatar] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const res = await axios.get('http://localhost:5000/api/user/profile', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setUser(res.data);

                if (res.data.avatars && res.data.avatars.length > 0) {
                    // Get the most recently generated avatar
                    setLatestAvatar(res.data.avatars[res.data.avatars.length - 1]);
                }
            } catch (err) {
                console.error("Failed to fetch profile", err);
                navigate('/login');
            }
        };

        fetchProfile();
    }, [navigate]);

    if (!user) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;

    if (!latestAvatar) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-surface gap-4">
                <p className="text-on-surface-variant">No avatars generated yet.</p>
                <button
                    onClick={() => navigate('/playground')}
                    className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-dim transition-colors"
                >
                    Go to Playground
                </button>
            </div>
        );
    }

    return (
        <div className="bg-surface font-body text-on-background antialiased h-screen overflow-hidden relative">
            <nav className="bg-white/80 backdrop-blur-xl docked full-width top-0 sticky z-50 transition-all duration-300 ease-out border-b border-surface-container">
                <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="text-xl font-bold tracking-tighter text-slate-900 font-headline">TailoredCanvas</span>
                        <div className="hidden md:flex gap-6">
                            <a className="text-slate-500 hover:text-slate-900 transition-colors font-headline tracking-tight" href="#">Catalog</a>
                            <button onClick={() => navigate('/playground')} className="text-slate-500 hover:text-slate-900 transition-colors font-headline tracking-tight">Playground</button>
                            <span className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 font-headline tracking-tight">Studio</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center bg-surface-container-low px-4 py-2 rounded-full gap-3">
                            <span className="text-xs font-bold text-on-surface-variant tracking-wider uppercase">Credits</span>
                            <span className="text-blue-700 font-bold">{user.credits}</span>
                        </div>
                        <img alt="Profile" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" src={user.selfieUrl} />
                    </div>
                </div>
            </nav>

            <aside className="flex flex-col h-[calc(100vh-72px)] w-64 fixed left-0 top-[72px] z-40 bg-slate-50 p-4 gap-2 border-r border-surface-container-highest">
                <div className="px-2 mb-6">
                    <h2 className="font-headline font-bold text-blue-700 text-lg">Atelier Studio</h2>
                    <p className="text-xs text-on-surface-variant font-medium">{user.email}</p>
                </div>
                <div className="flex flex-col gap-1">
                    <button onClick={() => navigate('/playground')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-200/50 rounded-xl hover:translate-x-1 transition-all duration-200 w-full text-left">
                        <span className="material-symbols-outlined">checkroom</span>
                        <span className="font-medium text-sm">Playground</span>
                    </button>
                    <button onClick={() => navigate('/onboarding')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-200/50 rounded-xl hover:translate-x-1 transition-all duration-200 w-full text-left">
                        <span className="material-symbols-outlined">straighten</span>
                        <span className="font-medium text-sm">Measurements</span>
                    </button>
                    <div className="flex items-center gap-3 px-4 py-3 bg-white text-blue-700 rounded-xl shadow-sm hover:translate-x-1 transition-all duration-200">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>accessibility_new</span>
                        <span className="font-medium text-sm">Avatar</span>
                    </div>
                </div>
            </aside>

            <main className="ml-64 h-[calc(100vh-72px)] relative canvas-bg-radial">
                {/* 3D Avatar Image Overlay */}
                <div className="absolute inset-0 z-0 flex items-center justify-center bg-surface-container-lowest">
                    <img className="h-full object-contain mix-blend-overlay max-h-[90vh]" src={latestAvatar.imageUrl} alt="Generated 3D Avatar" />
                </div>

                <div className="absolute top-8 left-8 z-10 space-y-2">
                    <h1 className="text-4xl font-headline font-extrabold tracking-tight text-on-background">3D Visualization</h1>
                    <div className="flex items-center gap-3 bg-surface-container-lowest/80 backdrop-blur-md px-4 py-2 rounded-full border border-surface-container editorial-shadow">
                        <span className="text-xs font-label font-bold text-on-surface-variant uppercase tracking-widest">Credits</span>
                        <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></div>
                        <span className="text-sm font-bold text-primary">{user.credits} Left</span>
                    </div>
                </div>

                <div className="absolute top-8 right-8 z-10 flex flex-col gap-4">
                    <div className="bg-surface-container-lowest/80 backdrop-blur-xl p-2 rounded-2xl flex flex-col gap-2 editorial-shadow border border-surface-container">
                        <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all text-on-surface-variant active:scale-90">
                            <span className="material-symbols-outlined">zoom_in</span>
                        </button>
                        <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all text-on-surface-variant active:scale-90">
                            <span className="material-symbols-outlined">zoom_out</span>
                        </button>
                        <div className="h-px bg-surface-container-highest mx-2"></div>
                        <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all text-on-surface-variant active:scale-90">
                            <span className="material-symbols-outlined">rotate_right</span>
                        </button>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-6 items-center">
                    <button onClick={() => navigate('/playground')} className="flex items-center gap-3 bg-surface-container-lowest text-on-surface px-8 py-4 rounded-full font-headline font-bold editorial-shadow hover:-translate-y-1 transition-all active:scale-95">
                        <span className="material-symbols-outlined">edit</span>
                        Edit Outfit
                    </button>
                    <button className="flex items-center gap-3 bg-gradient-to-br from-primary to-primary-container text-on-primary px-10 py-5 rounded-full font-headline font-extrabold text-lg shadow-xl hover:brightness-110 hover:-translate-y-1 transition-all active:scale-95">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>share</span>
                        Share Design
                    </button>
                </div>

                {latestAvatar.outfit && latestAvatar.outfit.length > 0 && (
                    <div className="absolute bottom-8 right-8 z-10">
                        <div className="bg-surface-container-lowest/80 backdrop-blur-lg rounded-2xl p-4 border border-surface-container editorial-shadow max-w-[280px]">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-label font-bold uppercase tracking-tighter text-on-surface-variant opacity-70">Outfit Details</span>
                                <span className="text-[10px] font-label font-bold text-primary">LIVE RENDER</span>
                            </div>

                            <h4 className="font-headline font-bold text-sm mb-1">{latestAvatar.outfit[0].name}</h4>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-on-surface-variant">{latestAvatar.outfit[0].category}</span>
                            </div>

                            <div className="mt-4 pt-4 border-t border-surface-container-high flex gap-2 overflow-x-auto pb-1">
                                {latestAvatar.outfit.map((item, i) => (
                                    <div key={i} className="w-12 h-12 shrink-0 bg-surface-container rounded-lg overflow-hidden border border-surface-container-highest">
                                        <img className="w-full h-full object-cover" src={item.imageUrl} alt={item.name} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AvatarView;
