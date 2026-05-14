import React from 'react';

const VideoStudio = ({ 
  result, isVisible, videoConfigs, updateVideoConfig, handleDownloadScript, 
  handleGenerateVideoIdeas, generatingVideoIdeas, videoIdeas, suggestedVideos, 
  setShowVideoModal, formData, pexelsQuery, setPexelsQuery, 
  handleSearchPexels, isSearchingPexels, pexelsVideos 
}) => {
  return (
    <div className={`${isVisible ? 'block' : 'hidden print:block'}`}>
       {/* Replaced vibrant gradient with corporate solid layout */}
       <div className="bg-[#1F2937] rounded-2xl p-8 mb-8 shadow-sm border-l-4 border-[#F97316]">
          <h3 className="text-2xl font-black mb-2 text-white font-['Montserrat']">Creative Studio</h3>
          <p className="text-gray-400 font-medium text-sm">Generate AI-powered social media posts and branded visuals.</p>
       </div>

       <h3 className="text-xl font-black text-[var(--color-text)] mb-6 border-b border-[rgba(128,128,128,0.2)] pb-3 font-['Montserrat'] uppercase tracking-widest">Video Concepts</h3>
       
       <div className="flex flex-col gap-12 mb-12">
          {result.contentRecommendations?.filter(p => p.format === 'Video').map((post, i) => (
              <div key={i} className="bg-white rounded-[2rem] border border-[rgba(128,128,128,0.2)] p-6">
                
                <div className="mb-6 border-b border-[rgba(128,128,128,0.2)] pb-4">
                   <span className="text-[9px] bg-[rgba(75,85,99,0.2)] text-[#4B5563] border border-[#4B5563] px-3 py-1 rounded-lg uppercase tracking-widest font-black mb-3 inline-block">Idea {i + 1}</span>
                   <h4 className="font-black text-xl text-[var(--color-text)] leading-tight break-words font-['Montserrat']">{post.concept}</h4>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-stretch">
                    <div className="lg:col-span-1 flex flex-col gap-6 h-full">
                        <div className="bg-[rgba(0,0,0,0.05)] p-4 rounded-2xl border border-[rgba(128,128,128,0.2)] space-y-4">
                           <div>
                              <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Video Length</label>
                              <select className="w-full bg-transparent border-b border-[rgba(255,255,255,0.2)] text-[var(--color-text)] py-1.5 text-xs font-bold outline-none cursor-pointer" value={videoConfigs[i]?.duration || '10s'} onChange={(e) => updateVideoConfig(i, 'duration', e.target.value)}>
                                  <option value="5s">5s (Short)</option><option value="10s">10s (Standard)</option><option value="15s">15s (Extended)</option>
                              </select>
                           </div>
                           <div>
                              <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Audio Style</label>
                              <select className="w-full bg-transparent border-b border-[rgba(255,255,255,0.2)] text-[var(--color-text)] py-1.5 text-xs font-bold outline-none cursor-pointer" value={videoConfigs[i]?.audio || 'Corporate'} onChange={(e) => updateVideoConfig(i, 'audio', e.target.value)}>
                                  <option value="Corporate">Corporate</option><option value="Trending">Trending Sound</option><option value="Voiceover">Voiceover</option>
                              </select>
                           </div>
                        </div>
                        
                        <div className="bg-[rgba(75,85,99,0.05)] p-5 rounded-2xl border border-[rgba(75,85,99,0.2)] flex-grow flex flex-col w-full min-h-[300px]">
                            <strong className="text-[#4B5563] text-[10px] uppercase tracking-widest block mb-4 border-b border-[#4B5563]/30 pb-2 font-['Montserrat']">Video Script</strong>
                            <div className="space-y-3 mb-6 overflow-y-auto pr-2 flex-grow">
                            {post.videoDetails?.script?.map((s, idx) => (
                               <div key={idx} className="flex gap-3 text-xs items-start">
                                   <strong className="text-[#EA580C] w-12 shrink-0 pt-0.5 font-['Montserrat']">{s.time || '0:00'}</strong> 
                                   <span className="text-[var(--color-text)] font-medium leading-relaxed">{s.visual || 'Scene details'}</span>
                               </div>
                            ))}
                            </div>
                            <button onClick={() => handleDownloadScript(post)} className="mt-auto w-full bg-[#4B5563] hover:bg-[#EA580C] text-white text-[10px] tracking-widest font-black py-3 rounded-xl transition shadow-[0_0_15px_rgba(75,85,99,0.4)] flex items-center justify-center gap-2 uppercase font-['Montserrat']">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                Download Script
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col space-y-6 bg-white border border-[rgba(128,128,128,0.2)] p-6 rounded-2xl h-full">
                        <button 
                           onClick={() => handleGenerateVideoIdeas(post.concept, i)} 
                           disabled={generatingVideoIdeas[i]} 
                           className="w-full bg-[#4B5563] text-white font-bold py-4 rounded-xl disabled:opacity-50 flex items-center justify-center gap-2">
                             {generatingVideoIdeas[i] ? (
                                 <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Generating...</>
                             ) : "Generate Video Ideas"}
                        </button>

                        <div className="flex-grow min-h-[300px]">
                            {videoIdeas[i] && videoIdeas[i].length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                                    {videoIdeas[i].map((idea, idx) => (
                                        <div key={idx} className="bg-[rgba(0,0,0,0.1)] border border-[rgba(128,128,128,0.2)] rounded-2xl p-4 flex flex-col h-full">
                                            <h4 className="font-black text-[var(--color-text)] mb-2 pb-2 border-b border-[rgba(128,128,128,0.2)] text-sm leading-tight font-['Montserrat'] uppercase tracking-wide">{idea.title}</h4>
                                            <div className="mb-2">
                                                <span className="text-[8px] font-black text-[#F97316] uppercase tracking-widest block mb-1 font-['Montserrat']">Hook (First 3s)</span>
                                                <p className="text-xs font-medium text-[var(--color-text)] italic line-clamp-2">"{idea.hook}"</p>
                                            </div>
                                            <div className="mb-2 flex-grow">
                                                <span className="text-[8px] font-black text-[var(--color-text-muted)] uppercase tracking-widest block mb-1 font-['Montserrat']">Concept</span>
                                                <p className="text-xs font-medium text-[var(--color-text-muted)] leading-relaxed line-clamp-3">{idea.concept}</p>
                                            </div>
                                            <div className="mt-auto pt-2 border-t border-[rgba(128,128,128,0.2)]">
                                                <span className="text-[8px] font-black text-[#EA580C] uppercase tracking-widest block mb-1 font-['Montserrat']">Call to Action</span>
                                                <span className="inline-block bg-[rgba(234,88,12,0.2)] text-[#EA580C] border border-[#EA580C] text-[9px] font-black px-2 py-1 rounded line-clamp-1 uppercase tracking-widest">{idea.cta}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="w-full h-full border-2 border-dashed border-[rgba(128,128,128,0.2)] rounded-2xl flex flex-col items-center justify-center text-[var(--color-text-muted)] font-medium">
                                    <svg className="w-12 h-12 mb-3 text-[rgba(128,128,128,0.3)] filter drop-shadow-[0_0_5px_rgba(255,255,255,0.1)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                    <span className="text-[10px] uppercase tracking-widest font-['Montserrat']">Click generate to create ideas</span>
                                </div>
                            )}
                        </div>

                        {suggestedVideos[i] && suggestedVideos[i].length > 0 && (
                            <div className="pt-4 border-t border-[rgba(128,128,128,0.2)] mt-4 animate-fade-in">
                                <h5 className="text-[9px] font-black text-[#F97316] uppercase tracking-widest mb-3 font-['Montserrat']">Stock Video Suggestions</h5>
                                <div className="flex gap-3 overflow-x-auto pb-2">
                                    {suggestedVideos[i].map((vid, tIndex) => (
                                        <div key={tIndex} className="min-w-[160px] max-w-[160px] bg-[rgba(0,0,0,0.1)] rounded-xl p-2 border border-[rgba(128,128,128,0.2)] shrink-0">
                                            <video src={vid.video_files[0]?.link} className="w-full h-20 rounded-lg bg-black object-cover mb-2 border border-[rgba(255,255,255,0.1)]" onMouseOver={e => e.target.play()} onMouseOut={e => e.target.pause()} muted loop></video>
                                            <p className="text-[10px] font-bold text-[var(--color-text)] truncate mb-2">{vid.user.name}</p>
                                            <button onClick={() => setShowVideoModal(vid)} className="w-full text-[9px] font-black tracking-widest text-white bg-[#4B5563] py-1.5 rounded hover:bg-[#F97316] transition uppercase font-['Montserrat']">Preview</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-1 space-y-6 h-full flex flex-col">
                        <div className="bg-gradient-to-b from-[#1F2937] to-[#4B5563] rounded-2xl p-5 border border-[#4B5563] text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F97316] opacity-20 blur-[40px] pointer-events-none"></div>
                            <h5 className="flex items-center gap-2 text-[10px] font-black text-[#F97316] uppercase tracking-widest mb-4 border-b border-[rgba(255,255,255,0.2)] pb-2 font-['Montserrat']">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                Pro Tips
                            </h5>
                            <ul className="space-y-4 text-xs font-medium text-slate-300 relative z-10">
                                <li className="bg-[rgba(255,255,255,0.05)] p-3 rounded-xl border border-[rgba(255,255,255,0.1)]">
                                    <strong className="text-white block mb-1 text-[10px] uppercase font-['Montserrat'] tracking-wider text-[#EA580C]">On-Screen Text</strong>
                                    Keep text under 6 words for maximum retention on a {videoConfigs[i]?.duration || '10s'} video.
                                </li>
                                <li className="bg-[rgba(255,255,255,0.05)] p-3 rounded-xl border border-[rgba(255,255,255,0.1)]">
                                    <strong className="text-white block mb-1 text-[10px] uppercase font-['Montserrat'] tracking-wider text-[#EA580C]">Audio Sync</strong>
                                    Since your goal is {formData.objective || 'Awareness'}, pair this with the '{videoConfigs[i]?.audio || 'Corporate'}' audio track.
                                </li>
                                <li className="bg-[rgba(255,255,255,0.05)] p-3 rounded-xl border border-[rgba(255,255,255,0.1)]">
                                    <strong className="text-white block mb-1 text-[10px] uppercase font-['Montserrat'] tracking-wider text-[#EA580C]">Call to Action</strong>
                                    End your video with: "Click the link in bio to learn more about {formData.businessType}!"
                                </li>
                            </ul>
                        </div>

                        <div className="bg-[rgba(0,0,0,0.1)] rounded-2xl p-4 border border-[rgba(128,128,128,0.2)] mt-auto">
                           <div className="flex justify-between items-center mb-3">
                              <span className="text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest font-['Montserrat']">Video Timeline</span>
                              <span className="text-[9px] font-black text-[#F97316] border border-[#F97316] px-2 py-0.5 rounded">{videoConfigs[i]?.duration || '10s'}</span>
                           </div>
                           <div className="w-full h-8 bg-[rgba(0,0,0,0.3)] rounded-lg relative overflow-hidden flex shadow-inner border border-[rgba(255,255,255,0.1)]">
                              <div className="w-1/4 border-r border-[rgba(255,255,255,0.2)] bg-[#F97316] flex items-center justify-center text-[8px] text-white font-black font-['Montserrat']">HOOK</div>
                              <div className="w-2/4 border-r border-[rgba(255,255,255,0.2)] bg-[#4B5563] flex items-center justify-center text-[8px] text-white font-black font-['Montserrat']">BODY</div>
                              <div className="w-1/4 bg-[#EA580C] flex items-center justify-center text-[8px] text-white font-black font-['Montserrat']">CTA</div>
                           </div>
                        </div>
                    </div>

                </div>
              </div>
          ))}
       </div>

       <div id="pexels-search-section" className="bg-white rounded-[2rem] border border-[rgba(128,128,128,0.2)] p-8">
           <h3 className="text-2xl font-black text-[var(--color-text)] mb-4 flex items-center gap-2 border-b border-[rgba(128,128,128,0.2)] pb-3 font-['Montserrat'] uppercase tracking-wide">
               <svg className="w-6 h-6 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
               Search Stock Videos
           </h3>
           <p className="text-[var(--color-text-muted)] mb-6 text-sm font-medium">Search for royalty-free stock videos to use in your campaigns.</p>
           <div className="flex flex-col md:flex-row gap-4 mb-8">
               <input type="text" value={pexelsQuery} onChange={e => setPexelsQuery(e.target.value)} placeholder={`e.g. ${formData.businessType || 'coffee'}, office...`} className="flex-1 p-3 rounded-xl font-medium outline-none" />
               <button onClick={handleSearchPexels} disabled={isSearchingPexels} className="bg-[#4B5563] text-white font-bold px-8 py-3 rounded-xl disabled:opacity-50">
                   {isSearchingPexels ? 'Searching...' : 'Search Videos'}
               </button>
           </div>
           {pexelsVideos.length > 0 && (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                   {pexelsVideos.map((vid, idx) => (
                       <div key={idx} className="bg-[rgba(31,41,55,0.6)] rounded-2xl p-2 border border-[rgba(249,115,22,0.3)] shadow-[0_0_15px_rgba(249,115,22,0.1)] relative">
                           <video controls src={vid.video_files[0]?.link} poster={vid.image} className="w-full rounded-xl bg-black h-40 object-cover mb-2 border border-[rgba(255,255,255,0.1)]"></video>
                           <div className="px-2 pb-2 flex flex-col gap-2">
                               <p className="text-[10px] text-[#9CA3AF] truncate w-full font-bold uppercase tracking-widest font-['Montserrat']">Creator: {vid.user.name}</p>
                               <button onClick={() => setShowVideoModal(vid)} className="w-full text-[10px] tracking-widest bg-[#4B5563] hover:bg-[#EA580C] text-white py-2 rounded-lg transition font-black uppercase font-['Montserrat']">
                                  Preview Video
                               </button>
                           </div>
                       </div>
                   ))}
               </div>
           )}
       </div>
    </div>
  );
};

export default VideoStudio;