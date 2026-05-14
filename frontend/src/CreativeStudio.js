import React from 'react';
import html2canvas from 'html2canvas';

const CreativeStudio = ({ 
  result, isVisible, detailedPosts, generatingDetailedPosts, creativeConfigs, 
  updateCreativeConfig, handleCopyText, handleGenerateFullPost, 
  creativePostForm, setCreativePostForm, handleGenerateCreativePost, 
  isGeneratingCreativePost, creativePostResult 
}) => {

  const handleDownloadPoster = async (elementId, filename) => {
      const element = document.getElementById(elementId);
      if (!element) return;
      
      try {
          const canvas = await html2canvas(element, { 
              useCORS: true,     
              allowTaint: true,
              scale: 2,
              backgroundColor: null 
          });
          const link = document.createElement('a');
          link.download = `${filename.replace(/\s+/g, '_')}_Creative.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
      } catch (err) {
          console.error(err);
          alert("Failed to render and download the poster. Please try again.");
      }
  };

  return (
    <div className={`${isVisible ? 'block' : 'hidden print:block'}`}>
       <div className="bg-[#1F2937] rounded-3xl p-8 mb-8 shadow-lg border border-[rgba(255,255,255,0.05)] relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#F97316] rounded-full mix-blend-multiply filter blur-[80px] opacity-20"></div>
          <h3 className="text-3xl font-black mb-2 text-white font-['Montserrat'] tracking-tight">Creative Studio</h3>
          <p className="text-[var(--color-text-muted)] font-medium text-sm">Generate AI-powered social media posts and stunning glassmorphic visual assets.</p>
       </div>
       
       {/* ========================================================================= */}
       {/* PART 1: STRATEGY TAB CREATIVES */}
       {/* ========================================================================= */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {result.contentRecommendations?.map((post, i) => {
              const currentPost = detailedPosts[i] || post;
              
              return (
              <div key={i} className="bg-white rounded-[2rem] border border-[rgba(128,128,128,0.2)] flex flex-col overflow-hidden h-full shadow-sm">
                <div className="bg-[rgba(128,128,128,0.05)] border-b border-[rgba(128,128,128,0.1)] p-5 flex justify-between items-center">
                  <div className="flex items-center gap-3 w-full pr-4">
                     <h4 className="font-black text-lg text-[var(--color-text)] break-words whitespace-normal font-['Montserrat']">{post.concept || 'Concept'}</h4>
                  </div>
                  <span className="text-[9px] bg-[#121212] text-white px-3 py-1.5 rounded-full uppercase tracking-widest font-black flex-shrink-0">{post.platform}</span>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                    <div className="mb-6 rounded-[1.5rem] overflow-hidden bg-[rgba(0,0,0,0.02)] flex flex-col items-center justify-center relative border border-[rgba(128,128,128,0.1)] w-full shadow-inner">
                       {generatingDetailedPosts[i] ? (
                          <div className="w-full aspect-[4/5] flex flex-col items-center justify-center p-8 bg-[var(--glass-bg)] absolute inset-0 z-10 backdrop-blur-md">
                             <div className="w-12 h-12 border-4 border-[rgba(128,128,128,0.2)] border-t-[#EA580C] rounded-full animate-spin mb-4"></div>
                             <p className="text-xs text-[#EA580C] font-black uppercase tracking-widest animate-pulse font-['Montserrat']">Synthesizing Design...</p>
                          </div>
                       ) : currentPost.image_url ? (
                          
                          <div id={`strategy-poster-${i}`} className="w-full aspect-[4/5] relative flex items-center justify-center overflow-hidden font-['Montserrat'] bg-black">
                              <img src={currentPost.image_url} crossOrigin="anonymous" alt="Generated Creative" className="absolute inset-0 w-full h-full object-cover opacity-70" />
                              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80"></div>
                              
                              <div className="relative z-10 w-[85%] mt-20 p-8 rounded-[2rem] bg-gradient-to-br from-[rgba(255,255,255,0.15)] to-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.3)] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col">
                                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#EA580C] rounded-full filter blur-[15px] opacity-80"></div>
                                  <div className="inline-block bg-[rgba(0,0,0,0.4)] text-white text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.2em] w-max mb-4 border border-[rgba(255,255,255,0.1)]">
                                      {post.platform}
                                  </div>
                                  <h2 className="text-white font-black text-2xl sm:text-3xl leading-[1.2] tracking-tight uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mb-6">
                                      {currentPost.textOverlay || "INNOVATE YOUR FUTURE"}
                                  </h2>
                                  {currentPost.cta && (
                                      <div className="mt-auto self-start bg-white text-[#121212] text-[10px] font-black tracking-widest uppercase px-5 py-2.5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.3)] flex items-center gap-2">
                                          {currentPost.cta}
                                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                      </div>
                                  )}
                              </div>
                          </div>

                       ) : (
                          <div className="w-full aspect-[4/5] flex flex-col items-center justify-center p-8 opacity-50">
                             <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest font-['Montserrat']">No Image Generated</p>
                          </div>
                       )}
                    </div>

                    {/* ADAPTIVE CAPTION BOX */}
                    <div className="bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] p-5 rounded-2xl relative mb-6 flex flex-col gap-4">
                        <button onClick={() => handleCopyText(`Caption: ${currentPost.caption}\nHashtags: ${currentPost.hashtags?.join(' ')}`)} className="absolute top-4 right-4 text-[var(--color-text-muted)] hover:text-[#EA580C] transition bg-[rgba(128,128,128,0.1)] p-1.5 shadow-sm border border-[rgba(128,128,128,0.2)] rounded-lg" title="Copy Text">
                           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 00-2-2h-8a2 2 0 00-2-2v8a2 2 0 002 2z" /></svg>
                        </button>
                        <div>
                            <span className="block text-[9px] font-black text-[#EA580C] uppercase tracking-widest mb-2 font-['Montserrat']">Caption</span>
                            <p className="text-sm font-medium text-[var(--color-text)] pr-8 break-words whitespace-pre-wrap leading-relaxed">{currentPost.caption}</p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[rgba(128,128,128,0.2)]">
                            {currentPost.hashtags?.map((tags, idx) => (
                                <span key={idx} className="bg-[rgba(128,128,128,0.1)] text-[var(--color-text-muted)] font-bold text-[9px] px-2.5 py-1 rounded-md border border-[rgba(128,128,128,0.2)]">{tags}</span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-2">
                       <button onClick={() => handleGenerateFullPost(post.concept, i)} disabled={generatingDetailedPosts[i]} className="flex-[1] bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] text-[var(--color-text)] py-3.5 rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] hover:bg-[rgba(128,128,128,0.1)] transition">
                         Regenerate
                       </button>
                       {currentPost.image_url && (
                          <button onClick={() => handleDownloadPoster(`strategy-poster-${i}`, post.concept)} className="flex-[1.5] bg-gradient-to-r from-[#121212] to-[#1f2937] text-white py-3.5 rounded-xl hover:from-[#EA580C] hover:to-[#F97316] transition-all flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] shadow-lg">
                             Download Graphic 📥
                          </button>
                       )}
                    </div>
                </div>
              </div>
          );
          })}
       </div>

       {/* ========================================================================= */}
       {/* PART 2: STANDALONE AI CREATOR */}
       {/* ========================================================================= */}
       <div className="mt-12 bg-white rounded-[2rem] border border-[rgba(128,128,128,0.2)] p-8 shadow-sm">
           <h3 className="text-2xl font-black text-[var(--color-text)] mb-2 flex items-center gap-3 font-['Montserrat'] tracking-tight">
               <span className="bg-[#EA580C] text-white p-2 rounded-xl shadow-md">
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
               </span>
               Standalone AI Creator
           </h3>
           <p className="text-[var(--color-text-muted)] mb-8 text-sm font-medium ml-12">Instantly generate 3 beautifully crafted visual assets tailored to your needs.</p>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 ml-0 md:ml-12">
              <div className="md:col-span-1">
                  <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Business or Product</label>
                  <input type="text" value={creativePostForm.brandName} onChange={e => setCreativePostForm({...creativePostForm, brandName: e.target.value})} placeholder="e.g. Chill Colombo or Startup" className="w-full p-4 rounded-xl bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] text-[var(--color-text)] focus:border-[#EA580C] outline-none transition font-medium" />
              </div>
              <div className="md:col-span-1">
                  <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Target Audience</label>
                  <input type="text" value={creativePostForm.targetAudience} onChange={e => setCreativePostForm({...creativePostForm, targetAudience: e.target.value})} placeholder="e.g. Couples and Dining Enthusiasts" className="w-full p-4 rounded-xl bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] text-[var(--color-text)] focus:border-[#EA580C] outline-none transition font-medium" />
              </div>
              <div className="md:col-span-1">
                  <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Platform</label>
                  <select value={creativePostForm.platform} onChange={e => setCreativePostForm({...creativePostForm, platform: e.target.value})} className="w-full p-4 rounded-xl bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] text-[var(--color-text)] outline-none font-medium cursor-pointer">
                      <option>Instagram</option><option>Facebook</option><option>LinkedIn</option><option>TikTok</option>
                  </select>
              </div>
              <div className="md:col-span-1">
                  <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Brand Tone</label>
                  <select value={creativePostForm.tone} onChange={e => setCreativePostForm({...creativePostForm, tone: e.target.value})} className="w-full p-4 rounded-xl bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] text-[var(--color-text)] outline-none font-medium cursor-pointer">
                      <option>Premium & Futuristic</option><option>Evocative & Classy</option><option>Bold & Aggressive</option><option>Corporate</option>
                  </select>
              </div>
              <div className="md:col-span-2">
                  <label className="block text-[9px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Kind of Post (Content Category)</label>
                  <select value={creativePostForm.postType || 'Mixed Variations'} onChange={e => setCreativePostForm({...creativePostForm, postType: e.target.value})} className="w-full p-4 rounded-xl bg-[rgba(128,128,128,0.05)] border border-[rgba(128,128,128,0.2)] text-[var(--color-text)] outline-none font-medium cursor-pointer focus:border-[#EA580C] transition">
                      <option value="Mixed Variations">Mixed Variations (3 Different Angles)</option>
                      <option value="Educational / How-To">Educational / How-To</option>
                      <option value="Promotional / Hard Sell">Promotional / Hard Sell</option>
                      <option value="Storytelling / Brand Lore">Storytelling / Brand Lore</option>
                      <option value="Engagement / Poll">Engagement / Community Question</option>
                      <option value="Behind the Scenes">Behind the Scenes</option>
                  </select>
              </div>
           </div>

           <button onClick={handleGenerateCreativePost} disabled={isGeneratingCreativePost} className="ml-0 md:ml-12 bg-[#121212] text-white px-8 py-4 rounded-xl disabled:opacity-50 mb-6 font-black uppercase tracking-widest text-[11px] shadow-xl hover:shadow-[#EA580C]/20 hover:bg-[#EA580C] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 w-full md:w-auto">
               {isGeneratingCreativePost ? 'Synthesizing Creatives...' : 'Generate Glassmorphic Assets'}
           </button>
           
           {/* MULTIPLE RESULTS (STANDALONE) */}
           {creativePostResult && creativePostResult.isMultiple && (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in mt-10 pt-10 border-t border-[rgba(128,128,128,0.2)]">
                   {creativePostResult.posts?.map((post, idx) => (
                       <div key={idx} className="bg-white rounded-[2rem] border border-[rgba(128,128,128,0.2)] overflow-hidden flex flex-col shadow-sm transition hover:shadow-xl hover:border-[#EA580C]">
                           {post.image_url ? (
                               
                               <div id={`standalone-poster-${idx}`} className="w-full aspect-[4/5] relative flex items-center justify-center overflow-hidden font-['Montserrat'] bg-[#0a0a0a]">
                                  <img src={post.image_url} crossOrigin="anonymous" alt="Generated Creative" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity" />
                                  <div className="absolute inset-0 bg-gradient-to-tr from-[#EA580C]/30 to-black/80"></div>
                                  
                                  <div className="absolute top-6 left-6 bg-[rgba(255,255,255,0.1)] backdrop-blur-md text-white text-[7px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.2em] border border-[rgba(255,255,255,0.2)] shadow-lg">
                                      {post.concept || "Creative"}
                                  </div>

                                  <div className="relative z-10 w-[80%] p-6 rounded-3xl bg-gradient-to-br from-[rgba(255,255,255,0.1)] to-transparent border border-[rgba(255,255,255,0.2)] shadow-[0_8px_32px_rgba(0,0,0,0.6)] flex flex-col items-center text-center">
                                      <h2 className="text-white font-black text-xl sm:text-2xl leading-[1.2] tracking-tight uppercase drop-shadow-md mb-5">
                                          {post.textOverlay}
                                      </h2>
                                      
                                      {post.cta && (
                                          <div className="bg-[#EA580C] text-white text-[9px] font-black tracking-widest uppercase px-5 py-2 rounded-full shadow-[0_4px_15px_rgba(234,88,12,0.4)]">
                                              {post.cta}
                                          </div>
                                      )}
                                  </div>
                               </div>

                           ) : (
                               <div className="w-full aspect-[4/5] bg-[rgba(128,128,128,0.05)] flex items-center justify-center">
                                   <span className="text-[10px] text-[var(--color-text-muted)] font-black uppercase tracking-widest">No Image Found</span>
                               </div>
                           )}

                           <div className="p-6 flex flex-col flex-grow bg-white">
                               <button onClick={() => handleDownloadPoster(`standalone-poster-${idx}`, post.concept)} className="w-full bg-[#121212] text-white py-3.5 rounded-xl mb-6 font-black uppercase tracking-widest text-[10px] shadow-md hover:bg-[#EA580C] hover:shadow-[#EA580C]/30 transition-all hover:-translate-y-0.5">
                                  Download Graphic 📥
                               </button>

                               {/* ADAPTIVE STANDALONE CAPTION BOX */}
                               <div className="flex justify-between items-center mb-4">
                                   <span className="block text-[9px] font-black text-[#EA580C] uppercase tracking-widest font-['Montserrat']">Post Copy</span>
                                   <button onClick={() => handleCopyText(`Caption: ${post.caption}\nHashtags: ${post.hashtags?.join(' ')}`)} className="text-[var(--color-text-muted)] hover:text-[#EA580C] transition bg-[rgba(128,128,128,0.05)] shadow-sm p-1.5 rounded-lg border border-[rgba(128,128,128,0.2)]" title="Copy Text">
                                       <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 00-2-2h-8a2 2 0 00-2-2v8a2 2 0 002 2z" /></svg>
                                   </button>
                               </div>
                               <p className="text-[13px] text-[var(--color-text)] whitespace-pre-wrap mb-5 flex-grow font-medium leading-relaxed">"{post.caption}"</p>
                               
                               {/* REPLACED: META AI INTERNET IMAGE SUGGESTION */}
                               {post.searchQuery && (
                                   <div className="mb-4 p-5 bg-gradient-to-br from-[rgba(234,88,12,0.05)] to-transparent rounded-xl border border-[#EA580C]/20 relative overflow-hidden">
                                      <div className="absolute top-0 right-0 w-16 h-16 bg-[#EA580C] opacity-10 rounded-bl-full"></div>
                                      <span className="block text-[9px] font-black text-[#EA580C] uppercase tracking-widest mb-2 font-['Montserrat'] flex items-center gap-1.5">
                                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 11V7h2v4H9zm0 4v-2h2v2H9z" /></svg>
                                          Meta AI Image Suggestion
                                      </span>
                                      <p className="text-[11px] text-[var(--color-text)] font-medium leading-relaxed mb-4">
                                          To match this exact caption, Meta AI recommends finding an internet post or stock image featuring: <strong className="text-[#EA580C] leading-snug">"{post.searchQuery}"</strong>. Find a visual that perfectly aligns with this subject.
                                      </p>
                                      <div className="flex gap-2">
                                          <a 
                                             href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(post.searchQuery)}`} 
                                             target="_blank" 
                                             rel="noopener noreferrer" 
                                             className="flex-1 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] text-[9px] py-2.5 rounded-lg font-black uppercase tracking-wider hover:border-[#EA580C] hover:text-[#EA580C] transition text-center shadow-sm"
                                          >
                                             Google Images 🔍
                                          </a>
                                          <a 
                                             href={`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(post.searchQuery)}`} 
                                             target="_blank" 
                                             rel="noopener noreferrer" 
                                             className="flex-1 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] text-[9px] py-2.5 rounded-lg font-black uppercase tracking-wider hover:border-[#E60023] hover:text-[#E60023] transition text-center shadow-sm"
                                          >
                                             Pinterest 📌
                                          </a>
                                      </div>
                                   </div>
                               )}

                               <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-[rgba(128,128,128,0.2)]">
                                   {post.hashtags?.map((tags, i) => (
                                       <span key={i} className="bg-[rgba(128,128,128,0.05)] text-[var(--color-text-muted)] font-bold text-[9px] px-2.5 py-1.5 rounded-md border border-[rgba(128,128,128,0.2)]">{tags}</span>
                                   ))}
                               </div>
                           </div>
                       </div>
                   ))}
               </div>
           )}
       </div>
    </div>
  );
};

export default CreativeStudio;