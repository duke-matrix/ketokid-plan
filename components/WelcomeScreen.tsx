
import React from 'react';
import { Logo } from './IconComponents';

export const WelcomeScreen: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-slate-600 p-8 animate-fade-in">
            <div className="mb-4">
                <Logo size={80} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome to KetoKid Plan</h2>
            <p className="max-w-xl mx-auto">
                Ready to create delicious, diabetic-friendly meals for your child?
                Fill out the form on the left with your child's preferences and let our AI assistant do the rest!
            </p>
            <div className="mt-8 space-y-4 text-left bg-slate-100 p-6 rounded-lg border border-slate-200 w-full max-w-md">
                <h3 className="font-semibold text-slate-700 text-center mb-3">How it works:</h3>
                <p className="flex items-start">
                    <span className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">1</span>
                    Tell us about your child's age and food tastes.
                </p>
                <p className="flex items-start">
                    <span className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">2</span>
                    Click "Generate Plan" and our AI crafts a custom plan.
                </p>
                 <p className="flex items-start">
                    <span className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">3</span>
                    Receive a kid-friendly meal plan with carb counts included.
                </p>
            </div>
        </div>
    );
};
