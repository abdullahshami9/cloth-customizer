import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Onboarding = () => {
    const navigate = useNavigate();
    const [measurements, setMeasurements] = useState({
        height: '',
        chest: '',
        waist: '',
        hips: ''
    });
    const [selfieUrl, setSelfieUrl] = useState('');
    const [error, setError] = useState('');

    const onChange = e => setMeasurements({ ...measurements, [e.target.name]: e.target.value });

    const handleMockUpload = () => {
        // Simulating upload by setting a mock URL
        setSelfieUrl('https://example.com/mock-selfie.jpg');
    };

    const handleSaveProgress = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { 'Authorization': `Bearer ${token}` }
            };

            await axios.put('http://localhost:5000/api/user/measurements', measurements, config);

            if (selfieUrl) {
                await axios.post('http://localhost:5000/api/user/selfie', { selfieUrl }, config);
            }
            alert('Progress Saved!');
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving progress');
        }
    };

    const handleNext = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { 'Authorization': `Bearer ${token}` }
            };

            await axios.put('http://localhost:5000/api/user/measurements', measurements, config);

            if (selfieUrl) {
                await axios.post('http://localhost:5000/api/user/selfie', { selfieUrl }, config);
            }

            // Update local storage user object
            const userStr = localStorage.getItem('user');
            if(userStr) {
                const user = JSON.parse(userStr);
                user.measurements = measurements;
                user.selfieUrl = selfieUrl;
                localStorage.setItem('user', JSON.stringify(user));
            }

            navigate('/playground');
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving data before proceeding');
        }
    };

    const isComplete = measurements.height && measurements.chest && measurements.waist && measurements.hips && selfieUrl;

    return (
        <main className="flex flex-col md:flex-row min-h-screen bg-surface">
            {/* Left Sidebar: Progress Tracking (Editorial Design) */}
            <aside className="md:w-1/3 lg:w-1/4 bg-surface-container-low p-8 md:p-12 flex flex-col justify-between border-none">
                <div>
                    <div className="flex items-center gap-2 mb-16">
                        <span className="text-primary font-bold text-2xl tracking-tighter">Atelier Studio</span>
                    </div>

                    <div className="space-y-10">
                        <div className="flex items-start gap-4">
                            <div className="mt-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold ring-4 ring-primary-container/20">
                                1
                            </div>
                            <div>
                                <p className="font-headline font-bold text-lg text-on-surface leading-tight">Measurements</p>
                                <p className="text-on-surface-variant text-sm mt-1">Precise sizing for your fit</p>
                            </div>
                        </div>

                        <div className={`flex items-start gap-4 ${selfieUrl ? '' : 'opacity-50'}`}>
                            <div className={`mt-1 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold ${selfieUrl ? 'border-primary text-primary' : 'border-outline-variant text-on-surface-variant'}`}>
                                2
                            </div>
                            <div>
                                <p className={`font-headline font-semibold text-lg leading-tight ${selfieUrl ? 'text-on-surface' : 'text-on-surface-variant'}`}>Visual Profile</p>
                                <p className="text-on-surface-variant text-sm mt-1">Upload your photo identity</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 opacity-50">
                            <div className="mt-1 w-8 h-8 rounded-full border-2 border-outline-variant flex items-center justify-center text-on-surface-variant text-xs font-bold">
                                3
                            </div>
                            <div>
                                <p className="font-headline font-semibold text-lg text-on-surface-variant leading-tight">Digital Twin</p>
                                <p className="text-on-surface-variant text-sm mt-1">3D Avatar Generation</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-auto pt-12">
                    <div className="p-6 rounded-xl bg-surface-container-highest/40 backdrop-blur-sm">
                        <span className="material-symbols-outlined text-primary mb-3">lightbulb</span>
                        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Pro Tip</p>
                        <p className="text-sm text-on-surface-variant leading-relaxed">For the best results, use a flexible cloth measuring tape and wear fitted clothing.</p>
                    </div>
                </div>
            </aside>

            {/* Right Canvas: Main Content */}
            <section className="flex-1 flex flex-col bg-surface-container-lowest md:rounded-l-[3rem] shadow-2xl relative z-10 p-6 md:p-20 overflow-y-auto">
                <div className="max-w-3xl w-full mx-auto">
                    <header className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight mb-4">The Precision Step.</h1>
                        <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl">Every great design begins with accurate data. Provide your dimensions below to unlock a truly bespoke experience.</p>
                    </header>

                    {error && <div className="mb-4 text-error text-sm font-semibold">{error}</div>}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        {/* Measurement Item: Height */}
                        <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3 px-1">Height (cm)</label>
                            <div className="relative">
                                <input type="number" name="height" value={measurements.height} onChange={onChange} className="w-full bg-surface-container-low border-none rounded-xl p-5 text-xl font-headline font-semibold focus:ring-2 focus:ring-primary-container transition-all outline-none" placeholder="180" />
                                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined">straighten</span>
                                </div>
                            </div>
                            <p className="mt-2 text-xs text-on-surface-variant px-1">Measured from floor to crown.</p>
                        </div>

                        {/* Measurement Item: Chest */}
                        <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3 px-1">Chest (cm)</label>
                            <div className="relative">
                                <input type="number" name="chest" value={measurements.chest} onChange={onChange} className="w-full bg-surface-container-low border-none rounded-xl p-5 text-xl font-headline font-semibold focus:ring-2 focus:ring-primary-container transition-all outline-none" placeholder="102" />
                                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined">checkroom</span>
                                </div>
                            </div>
                            <p className="mt-2 text-xs text-on-surface-variant px-1">Fullest part of your chest.</p>
                        </div>

                        {/* Measurement Item: Waist */}
                        <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3 px-1">Waist (cm)</label>
                            <div className="relative">
                                <input type="number" name="waist" value={measurements.waist} onChange={onChange} className="w-full bg-surface-container-low border-none rounded-xl p-5 text-xl font-headline font-semibold focus:ring-2 focus:ring-primary-container transition-all outline-none" placeholder="88" />
                                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined">texture</span>
                                </div>
                            </div>
                            <p className="mt-2 text-xs text-on-surface-variant px-1">Natural waistline, above navel.</p>
                        </div>

                        {/* Measurement Item: Hips */}
                        <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3 px-1">Hips (cm)</label>
                            <div className="relative">
                                <input type="number" name="hips" value={measurements.hips} onChange={onChange} className="w-full bg-surface-container-low border-none rounded-xl p-5 text-xl font-headline font-semibold focus:ring-2 focus:ring-primary-container transition-all outline-none" placeholder="96" />
                                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined">accessibility_new</span>
                                </div>
                            </div>
                            <p className="mt-2 text-xs text-on-surface-variant px-1">Widest point of your hips.</p>
                        </div>
                    </div>

                    {/* Bento Style Section: Upload */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                        <div
                            onClick={handleMockUpload}
                            className={`md:col-span-2 bg-surface-container-low rounded-[2rem] p-10 flex flex-col justify-center items-center border-2 border-dashed ${selfieUrl ? 'border-primary bg-primary/5' : 'border-outline-variant hover:bg-white hover:border-primary-container'} transition-all cursor-pointer group`}
                        >
                            <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-primary text-3xl">{selfieUrl ? 'check_circle' : 'add_a_photo'}</span>
                            </div>
                            <h3 className="font-headline font-bold text-xl text-on-surface">{selfieUrl ? 'Selfie Uploaded' : 'Upload Your Selfie'}</h3>
                            <p className="text-on-surface-variant text-sm mt-2 text-center">We use this to calibrate your 3D proportions.<br />JPG or PNG, max 10MB.</p>
                        </div>
                        <div className="bg-surface-container-high/50 rounded-[2rem] overflow-hidden relative group">
                            <img alt="Reference for measurements" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoJGhEnETufxpLt3R6PvyaCrKH1XGqKgm-Bms_jTFtGl8NDQvDcJdNrdA2jDYpWEWku3PWORZFHWiIfskbTImGNAbAMrwNN1eUzkDvKaAYQQa0sQyHG3etlb8ocAbjdqImYBq_fRgwjsKJoEUMSx5qaliunMWclvyq_yg_Z6JqTu7kCd43YwLbhER3g7l2otL6RLOONCshAayfkOb0YwlK0f267KiGRvnJpKErSVoVSVU9OIjkNoXuyv93_62P32Ae6PYzCta8vQ-y" />
                            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-6">
                                <p className="text-white text-xs font-bold uppercase tracking-widest">Guide</p>
                                <p className="text-white/90 text-sm font-medium">Visualizing the fit</p>
                            </div>
                        </div>
                    </div>

                    {/* Transactional Footer */}
                    <footer className="flex flex-col md:flex-row items-center justify-between gap-8 pt-10 border-t border-outline-variant/10">
                        <div className="flex flex-col items-center md:items-start">
                            <button disabled className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-high text-outline font-medium cursor-not-allowed grayscale opacity-60">
                                <span className="material-symbols-outlined">auto_awesome</span>
                                Generate 3D Avatar
                            </button>
                            <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter mt-2 font-bold">Available in Playground</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <button onClick={handleSaveProgress} className="text-primary font-semibold text-sm hover:underline">Save Progress</button>
                            <button
                                onClick={handleNext}
                                disabled={!isComplete}
                                className={`px-10 py-4 rounded-full font-bold shadow-xl transition-all text-lg ${isComplete ? 'bg-gradient-to-br from-primary to-primary-container text-white hover:scale-[1.02] active:scale-95 shadow-primary-container/20' : 'bg-surface-container-high text-outline cursor-not-allowed'}`}
                            >
                                Next: Styling Playground
                            </button>
                        </div>
                    </footer>
                </div>
            </section>
        </main>
    );
};

export default Onboarding;
