import React from 'react';

const Strategy = ({ result, formData, isVisible }) => {
  return (
    <div className={`${isVisible ? 'block' : 'hidden print:block'}`}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2 bg-gradient-to-br p-8 md:p-10 rounded-[2rem] relative overflow-hidden group">
          <div className="absolute inset-0 bg-black opacity-30 pointer-events-none mix-blend-multiply"></div>
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#F97316] opacity-20 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#4B5563] opacity-20 rounded-full blur-[60px] pointer-events-none"></div>
          <div className="relative z-10 h-full flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <p className="text-[#F97316] font-black uppercase tracking-widest text-[10px] font-['Montserrat']">Target Audience</p>
            </div>
            <h3 className="font-black text-4xl md:text-5xl lg:text-6xl mb-6 text-[#4B5563] drop-shadow-[0_0_10px_rgba(75,85,99,0.5)] leading-tight font-['Montserrat']">
              {result.refinedAudience?.suggestedAudienceSize || 'Specific Niche'}
            </h3>
            <div className="bg-[rgba(10,15,44,0.4)] border border-[rgba(249,115,22,0.3)] p-5 rounded-2xl backdrop-blur-md">
              <p className="text-[#E2E8F0] text-sm md:text-base font-medium leading-relaxed">{result.refinedAudience?.psychographics}</p>
              <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.1)] flex flex-wrap gap-6">
                  <div><span className="block text-[10px] font-black uppercase tracking-widest text-[#EA580C] font-['Montserrat']">Target Age Range</span><span className="font-bold text-white">{formData.ageMin || '18'} - {formData.ageMax || '65'}</span></div>
                  <div><span className="block text-[10px] font-black uppercase tracking-widest text-[#EA580C] font-['Montserrat']">Location</span><span className="font-bold text-white">{formData.city || 'Global'}, {formData.country}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white p-8 rounded-[2rem] flex-1 flex flex-col justify-center items-center text-center group">
            <p className="text-[var(--color-text-muted)] font-black uppercase tracking-widest text-[10px] mb-5 font-['Montserrat']">Brand Color Palette</p>
            <div className="flex flex-wrap justify-center gap-3">
              {result.creativeDirection?.colorPalette?.map((hex, i) => (
                <div key={i} className="relative group/color"><div className="w-14 h-14 rounded-2xl shadow-inner border border-[rgba(255,255,255,0.2)] transform hover:scale-110 hover:-translate-y-2 transition-all duration-300 cursor-pointer" style={{backgroundColor: hex, boxShadow: `0 0 15px ${hex}80`}}></div><span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-[#0A0F2C] text-white text-[10px] font-bold tracking-wider px-2 py-1 rounded-lg opacity-0 group-hover/color:opacity-100 transition-opacity z-10 shadow-lg pointer-events-none border border-[#F97316]">{hex}</span></div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#4B5563] to-[#F97316] p-8 rounded-[2rem] text-white flex-1 flex flex-col justify-center items-center text-center relative overflow-hidden group shadow-[0_0_20px_rgba(75,85,99,0.4)]">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-[#F97316] font-black uppercase tracking-widest text-[8px] mb-2 font-['Montserrat']">Top Platform</p>
              <p className="font-black text-lg leading-snug font-['Montserrat'] tracking-wide text-shadow-sm">
                {result.mediaStrategy?.topEngagementMedia || 'Mixed Media'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Strategy;