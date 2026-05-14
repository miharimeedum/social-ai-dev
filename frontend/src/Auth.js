import React, { useState } from 'react';
import './App.css';

const Auth = ({ 
  isDarkMode, 
  setIsDarkMode, 
  isRegistering, 
  setIsRegistering, 
  handleAuth, 
  handleAuthChange 
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 font-['Montserrat'] ${isDarkMode ? 'bg-[#111216]' : 'bg-[#E5E7EB]'}`}>
      
      <div className="max-w-[900px] w-full flex flex-col md:flex-row rounded-[20px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10">
        
        {/* Subtle Theme Toggle */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)} 
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/20 text-gray-400 hover:text-[#F97316] transition"
          title="Toggle Theme"
        >
          {isDarkMode ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
          )}
        </button>

        {/* Image Container */}
        <div className="w-full md:w-1/2 bg-[var(--color-primary)] relative hidden md:block border-r border-[var(--glass-border)]">
          <img 
            src="https://bdpr.telkomuniversity.ac.id/wp-content/uploads/2025/12/image-6.jpeg" 
            alt="AI Wireframe" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Form Container */}
        <div className="w-full md:w-1/2 bg-[#21242C] p-10 md:p-14 flex flex-col justify-center relative">
          
          {/* Logo at the Top Right */}
          <div className="flex flex-col items-center mb-10">
            <h1 className="text-4xl font-black text-white tracking-widest uppercase">
              SOCIAL <span className="text-[#F97316]">AI</span>
            </h1>
            <p className="text-[10px] text-[#F97316] tracking-[0.3em] font-bold mt-1 uppercase">Empowering SMEs</p>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-300 text-center mb-8 tracking-wider uppercase">
            {isRegistering ? 'Register' : 'Login'}
          </h2>
          
          <form onSubmit={handleAuth} className="space-y-6">
            
            {isRegistering && (
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Username</label>
                <input 
                  required 
                  name="username" 
                  onChange={handleAuthChange} 
                  placeholder="USERNAME" 
                  className="w-full bg-[#2A2D36] border border-[#3A3D46] rounded-lg p-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] transition text-sm font-medium" 
                />
              </div>
            )}
            
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
              <input 
                required 
                type="email" 
                name="email" 
                onChange={handleAuthChange} 
                placeholder="EMAIL" 
                className="w-full bg-[#2A2D36] border border-[#3A3D46] rounded-lg p-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] transition text-sm font-medium" 
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <input 
                  required 
                  type={showPassword ? "text" : "password"} 
                  name="password" 
                  onChange={handleAuthChange} 
                  placeholder="PASSWORD" 
                  className="w-full bg-[#2A2D36] border border-[#3A3D46] rounded-lg p-3.5 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] transition text-sm font-medium tracking-widest" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#F97316] transition"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {!isRegistering && (
              <div className="flex justify-end mt-2">
                <span className="text-sm text-gray-400 hover:text-[#F97316] cursor-pointer underline decoration-transparent hover:decoration-[#F97316] underline-offset-4 transition-all">
                  Forgot Password?
                </span>
              </div>
            )}
            
            <button 
              type="submit" 
              className="w-full py-3.5 bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-black rounded-lg transition-all mt-8 text-sm uppercase tracking-widest shadow-[0_4px_15px_rgba(249,115,22,0.2)] hover:shadow-[0_4px_20px_rgba(249,115,22,0.4)] transform hover:-translate-y-0.5"
            >
              {isRegistering ? 'Register' : 'Login'}
            </button>
            
            <div className="text-center pt-4">
              <span className="text-sm text-gray-400">
                {isRegistering ? "Already have an account? " : "Don't have an account? "}
                <span 
                  onClick={() => setIsRegistering(!isRegistering)} 
                  className="text-white hover:text-[#F97316] cursor-pointer hover:underline underline-offset-4 transition font-bold"
                >
                  {isRegistering ? 'Login' : 'Sign Up'}
                </span>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;