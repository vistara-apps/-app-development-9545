import React from 'react';
import { Sparkles, User } from 'lucide-react';

interface HeaderProps {
  user: { email: string; subscriptionTier: string } | null;
  onLogin: () => void;
  onLogout: () => void;
}

export function Header({ user, onLogin, onLogout }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-surface/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-gray-900">ContentSpark AI</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
              Pricing
            </a>
          </nav>
          
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">{user.email}</span>
                  <span className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium">
                    {user.subscriptionTier}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="btn-outline text-sm px-4 py-2"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={onLogin}
                  className="btn-outline text-sm px-4 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={onLogin}
                  className="btn-primary text-sm px-4 py-2"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}