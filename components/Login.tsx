import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User } from '../types';
import Logo from './Logo';

const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input
        {...props}
        className="w-full bg-slate-800/80 border border-white/10 rounded-lg py-3 px-4 text-cyan-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-shadow duration-300"
    />
);

const FormButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & {variant?: 'primary' | 'secondary'}> = ({ children, variant = 'primary', ...props }) => {
    const primaryClasses = "bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/50";
    const secondaryClasses = "bg-slate-700/50 text-slate-300 hover:bg-slate-700/80";

    return (
        <button
            {...props}
            className={`w-full rounded-lg py-3 px-6 font-semibold hover:scale-105 transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${variant === 'primary' ? primaryClasses : secondaryClasses}`}
        >
            {children}
        </button>
    );
};


const Login: React.FC = () => {
    const { login } = useAuth();
    const [step, setStep] = useState<'email' | 'password' | 'username' | 'avatar'>('email');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        username: '',
        avatar: `https://i.pravatar.cc/150?u=person0`,
    });
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const predefinedAvatars = Array.from({ length: 12 }, (_, i) => `https://i.pravatar.cc/150?u=person${i}`);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(null);
    };

    const handleNext = () => {
        if (step === 'email') {
            if (!formData.email.includes('@')) {
                setError('Please enter a valid email.');
                return;
            }
            setStep('password');
        } else if (step === 'password') {
            if (formData.password.length < 6) {
                setError('Password must be at least 6 characters long.');
                return;
            }
            setStep('username');
        } else if (step === 'username') {
            if (formData.username.length < 3) {
                setError('Username must be at least 3 characters long.');
                return;
            }
            setStep('avatar');
        }
    };
    
    const handleBack = () => {
        setError(null);
        if (step === 'password') setStep('email');
        if (step === 'username') setStep('password');
        if (step === 'avatar') setStep('username');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, avatar: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFinish = () => {
        const user: User = { 
            name: formData.username, 
            imageUrl: formData.avatar
        };
        login(user);
    };

    const renderStep = () => {
        switch (step) {
            case 'email':
                return <>
                    <h2 className="text-2xl font-bold text-cyan-200 mb-2">Sign in to ChatAIBot</h2>
                    <p className="text-slate-400 mb-6">Enter your email to continue</p>
                    <FormInput type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} />
                    <div className="mt-6 w-full"><FormButton onClick={handleNext}>Next</FormButton></div>
                </>;
            case 'password':
                return <>
                    <h2 className="text-2xl font-bold text-cyan-200 mb-2">Welcome Back</h2>
                    <p className="text-slate-400 mb-6 break-all">{formData.email}</p>
                    <FormInput type="password" name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} />
                    <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                        <FormButton onClick={handleBack} variant="secondary">Back</FormButton>
                        <FormButton onClick={handleNext}>Next</FormButton>
                    </div>
                </>;
            case 'username':
                return <>
                    <h2 className="text-2xl font-bold text-cyan-200 mb-2">Create a username</h2>
                    <p className="text-slate-400 mb-6">Choose a unique name for your profile</p>
                    <FormInput type="text" name="username" placeholder="Username" value={formData.username} onChange={handleInputChange} />
                     <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                        <FormButton onClick={handleBack} variant="secondary">Back</FormButton>
                        <FormButton onClick={handleNext}>Next</FormButton>
                    </div>
                </>;
            case 'avatar':
                return <>
                    <h2 className="text-2xl font-bold text-cyan-200 mb-2">Choose your look</h2>
                    <p className="text-slate-400 mb-6">Select an avatar or upload your own</p>
                    <div className="grid grid-cols-4 gap-4 mb-6 w-full">
                        {predefinedAvatars.map(url => (
                            <img key={url} src={url} alt="avatar" onClick={() => setFormData(p => ({...p, avatar: url}))} className={`w-16 h-16 rounded-full cursor-pointer object-cover transition-all duration-200 ${formData.avatar === url ? 'ring-4 ring-cyan-400 scale-110' : 'opacity-70 hover:opacity-100'}`} />
                        ))}
                    </div>
                     <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                    <FormButton onClick={() => fileInputRef.current?.click()} variant="secondary">Upload Custom Icon</FormButton>
                    <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                        <FormButton onClick={handleBack} variant="secondary">Back</FormButton>
                        <FormButton onClick={handleFinish}>Finish</FormButton>
                    </div>
                </>;
        }
    }

    return (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center justify-center animate-float">
            <div className="absolute inset-[-2px] bg-gradient-to-r from-blue-500/50 to-purple-600/50 rounded-3xl blur-lg opacity-60 animate-pulse-glow"></div>
            <div className="relative w-full bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/40 flex flex-col items-center p-8 md:p-12 text-center">
                <div className="w-20 h-20 mb-6 flex-shrink-0">
                    {step === 'avatar' ? (
                        <img src={formData.avatar} alt="Selected Avatar" className="w-full h-full object-cover rounded-full shadow-lg" />
                    ) : (
                        <Logo />
                    )}
                </div>
                <div className="w-full flex flex-col items-center">
                    {renderStep()}
                    {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
                </div>
            </div>
        </div>
    );
};

export default Login;
