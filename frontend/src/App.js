import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Tooltip, Legend, ResponsiveContainer, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';
import Auth from './Auth';
import Strategy from './Strategy';
import CreativeStudio from './CreativeStudio';
import VideoStudio from './VideoStudio';
import BudgetAnalytics from './BudgetAnalytics';
import './App.css';

const SocialIcons = {
  Facebook: <svg className="w-6 h-6 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>,
  Instagram: <svg className="w-6 h-6 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  'Google Ads': <svg className="w-6 h-6 text-[#FBBC05]" fill="currentColor" viewBox="0 0 24 24"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44-3.92 0-7.07-3.2-7.07-7.27s3.15-7.27 7.07-7.27c1.8 0 3.44.66 4.69 1.77l2.09-2.05C17.22 2.67 14.83 1.5 12.18 1.5 6.28 1.5 1.4 6.21 1.4 12s4.88 10.5 10.78 10.5c5.78 0 10.23-4 10.23-10.27 0-.74-.11-1.42-.3-2.08z"/></svg>,
  LinkedIn: <svg className="w-6 h-6 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
  TikTok: <svg className="w-6 h-6 text-[#00F2FE]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.12-1.02 4.22-2.61 5.61-1.68 1.48-3.99 2.13-6.19 1.79-2.02-.32-3.86-1.45-4.99-3.09-1.1-1.61-1.5-3.64-1.07-5.58.46-2.09 1.83-3.92 3.65-4.91 1.62-.88 3.58-1.08 5.37-.62.06 1.47.03 2.95.06 4.42-1.05-.21-2.19-.18-3.15.34-.84.45-1.52 1.25-1.76 2.19-.24.96-.06 2.01.46 2.83.56.88 1.55 1.43 2.58 1.5 1.07.07 2.16-.2 2.97-.9.79-.68 1.22-1.73 1.27-2.76.08-4.44.02-8.89.04-13.33z"/></svg>,
  YouTube: <svg className="w-6 h-6 text-[#FF0000]" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122-2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
};

const businessTypesOptions = ["Restaurant & Lounge", "Retail", "Service", "Manufacturing", "Food & Beverage", "Tech Startup", "Real Estate", "Health & Wellness", "Education/E-Learning", "E-commerce", "Travel & Tourism"];
const brandToneOptions = ["Luxurious & Premium", "Professional & Corporate", "Playful & Fun", "Inspirational & Motivational", "Educational & Informative", "Urgent / Hard Sell"];
const uspOptions = ["Live Music & International Buffet", "Eco-Friendly & Sustainable", "24/7 Customer Support", "Handmade & Artisanal", "Premium High-Quality", "Affordable & Budget-Friendly", "Fast & Free Delivery"];
const objectiveOptions = ["Event Promotion", "Brand Awareness", "Lead Generation", "Sales Conversion", "Website Traffic", "App Installs", "Community Engagement", "Customer Retention"];
const competitorSuggestions = ["Direct local rivals", "Major online marketplaces (e.g. Daraz)", "International franchise brands", "Local neighborhood shops"];
const seasonalSuggestions = ["Valentine Day", "Women's Day", "Christmas & NYE", "Sinhala & Tamil New Year (Avurudu)", "Black Friday / Cyber Monday", "Ramadan / Eid"];

// PRE-FILLED TO MATCH "CHILL COLOMBO" RESTAURANT/EVENT PROMOTIONS
const initialFormState = {
  businessType: 'Restaurant & Lounge', uniqueSellingPoint: 'Live Music, BYOB & International Buffet', brandTone: 'Luxurious & Premium', ageMin: '21', ageMax: '50', 
  country: 'Sri Lanka', province: 'Western Province', city: 'Colombo', currency: 'LKR', budget: '50000', objective: 'Event Promotion', channels: ['Instagram', 'Facebook'], competitors: 'Local premium restaurants and lounges', seasonal: "Valentine's Day, Women's Day"
};

const Logo = () => (
  <div className="flex items-center gap-2 cursor-pointer no-print">
    <div>
      <h1 className="text-xl font-black tracking-widest text-[#F97316] drop-shadow-[0_4px_6px_rgba(249,115,22,0.3)] font-['Montserrat']">SOCIAL AI</h1>
      <p className="text-[9px] text-slate-500 font-bold tracking-widest uppercase font-['Montserrat']">Empowering SMEs</p>
    </div>
  </div>
);

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('auth'); 
  const [isRegistering, setIsRegistering] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [resultTab, setResultTab] = useState('strategy'); 
  
  const [userHistory, setUserHistory] = useState([]);
  const [result, setResult] = useState(null);
  const [performanceData, setPerformanceData] = useState([]);
  const [activeCampaign, setActiveCampaign] = useState(null);

  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [loadingProgress, setLoadingProgress] = useState(0);

  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '' });
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  const [globalCountries, setGlobalCountries] = useState([]);
  const [globalProvinces, setGlobalProvinces] = useState([]);
  const [globalCities, setGlobalCities] = useState([]);

  const [formData, setFormData] = useState(initialFormState);

  const [creativeConfigs, setCreativeConfigs] = useState({}); 
  const [detailedPosts, setDetailedPosts] = useState({});
  const [generatingDetailedPosts, setGeneratingDetailedPosts] = useState({});
  
  const [videoConfigs, setVideoConfigs] = useState({}); 
  const [videoIdeas, setVideoIdeas] = useState({});
  const [generatingVideoIdeas, setGeneratingVideoIdeas] = useState({});
  const [suggestedVideos, setSuggestedVideos] = useState({});
  
  const [displayCurrency, setDisplayCurrency] = useState('LKR');
  const [exchangeRate, setExchangeRate] = useState(1.0);
  const [dbInsights, setDbInsights] = useState(null);
  const [isAnalyzingDb, setIsAnalyzingDb] = useState(false);

  const [pexelsQuery, setPexelsQuery] = useState('');
  const [pexelsVideos, setPexelsVideos] = useState([]);
  const [isSearchingPexels, setIsSearchingPexels] = useState(false);
  
  const [showVideoModal, setShowVideoModal] = useState(null);

  // PRE-FILLED CREATIVE CONFIGURATION TO MATCH CHILL COLOMBO POSTS
  const [creativePostForm, setCreativePostForm] = useState({
      brandName: 'Chill Colombo', targetAudience: 'Couples and Dining Enthusiasts', platform: 'Instagram', tone: 'Evocative & Classy', postType: 'Mixed Variations', postRatio: '4:5 (Portrait)'
  });
  
  const [creativePostResult, setCreativePostResult] = useState(null);
  const [isGeneratingCreativePost, setIsGeneratingCreativePost] = useState(false);
  const [isDetectingCompetitors, setIsDetectingCompetitors] = useState(false);

  useEffect(() => {
    axios.get('https://countriesnow.space/api/v0.1/countries/states')
      .then(res => setGlobalCountries(res.data.data))
      .catch(err => console.error("Error fetching global locations:", err));
  }, []);

  const fetchGlobalCities = async (countryName, stateName) => {
    if (!countryName || !stateName) { setGlobalCities([]); return; }
    try {
      const res = await axios.post('https://countriesnow.space/api/v0.1/countries/state/cities', {
        country: countryName, state: stateName
      });
      setGlobalCities(res.data.data);
      setFormData(prev => ({ ...prev, city: '' })); 
    } catch (e) {
      setGlobalCities([]);
      setFormData(prev => ({ ...prev, city: '' }));
    }
  };

  useEffect(() => {
    let textInterval;
    let progressInterval;
    if (loading) {
      let step = 0;
      const steps = ['Analyzing Meta & Google Ads Data...', 'Identifying Target Demographics...', 'Drafting Creative Content...', 'Calculating Budget Strategy...'];
      setLoadingText(steps[0]);
      setLoadingProgress(10);
      textInterval = setInterval(() => { step++; if (step < steps.length) setLoadingText(steps[step]); }, 2500);
      progressInterval = setInterval(() => { setLoadingProgress(prev => (prev < 90 ? prev + 5 : prev)); }, 500);
    } else {
      setLoadingProgress(0);
    }
    return () => { clearInterval(textInterval); clearInterval(progressInterval); };
  }, [loading]);

  const fetchHistory = useCallback(async () => {
    if (!currentUser) return;
    try {
      const res = await axios.get(`http://localhost:5001/api/history/${currentUser.id}`);
      setUserHistory(res.data.history);
    } catch (err) { console.error("Error fetching history"); }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser && (currentView === 'dashboard' || currentView === 'history')) {
      fetchHistory();
    }
  }, [currentView, currentUser, fetchHistory]);

  const handleAuthChange = (e) => setAuthForm({ ...authForm, [e.target.name]: e.target.value });
  
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      let updated = [...formData.channels];
      if (checked) updated.push(value); else updated = updated.filter(c => c !== value);
      setFormData({ ...formData, channels: updated });
    } else {
      let updates = { [name]: value };
      if (name === 'country') {
        const selected = globalCountries.find(c => c.name === value);
        const states = selected ? selected.states : [];
        setGlobalProvinces(states);
        updates.province = ''; 
        setGlobalCities([]);
      } else if (name === 'province') {
        fetchGlobalCities(formData.country, value);
      }
      setFormData(prev => ({ ...prev, ...updates }));
    }
  };

  const handleSuggestionClick = (field, text) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field] ? `${prev[field]}, ${text}` : text
    }));
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? '/api/register' : '/api/login';
    try {
      const res = await axios.post(`http://localhost:5001${endpoint}`, authForm);
      if (res.data.success) {
        setCurrentUser(res.data.user);
        setCurrentView('dashboard');
      }
    } catch (err) { alert(err.response?.data?.error || "Authentication failed. Please check credentials."); }
  };

  const handleLogout = () => { setCurrentUser(null); setCurrentView('auth'); setAuthForm({username: '', email: '', password: ''}); };

  const handleAnalyzeDatabase = async () => {
      setIsAnalyzingDb(true);
      try {
          const res = await axios.get('http://localhost:5001/api/ai/database-insights');
          if (res.data.success) {
              setDbInsights(res.data.data);
          } else {
              alert(res.data.message || "No data available to analyze.");
          }
      } catch (error) {
          alert("Failed to analyze database. Ensure the backend is running and data exists.");
      }
      setIsAnalyzingDb(false);
  };

  const updateCreativeConfig = (index, field, value) => {
      setCreativeConfigs(prev => ({
          ...prev,
          [index]: { ...prev[index], [field]: value }
      }));
  };

  const updateVideoConfig = (index, field, value) => {
      setVideoConfigs(prev => ({
          ...prev,
          [index]: { ...prev[index], [field]: value }
      }));
  };

  const handleGenerateFullPost = async (concept, index) => {
      setGeneratingDetailedPosts(prev => ({ ...prev, [index]: true }));
      try {
          const payload = {
              brandName: formData.businessType,
              targetAudience: `Ages ${formData.ageMin}-${formData.ageMax}`,
              platform: creativeConfigs[index]?.format || 'Social Media',
              tone: formData.brandTone || 'Professional',
              concept: concept
          };
          
          const res = await axios.post('http://localhost:5001/api/ai/generate-creative-post', payload);
          if (res.data) {
              setDetailedPosts(prev => ({ ...prev, [index]: res.data }));
          }
      } catch (err) {
          alert("Failed to generate AI post. Ensure API keys are active.");
      }
      setGeneratingDetailedPosts(prev => ({ ...prev, [index]: false }));
  };

  const handleGenerateVideoIdeas = async (concept, index) => {
      setGeneratingVideoIdeas(prev => ({ ...prev, [index]: true }));
      try {
          const payload = {
              businessType: formData.businessType || 'Business',
              targetAudience: `Ages ${formData.ageMin}-${formData.ageMax} in ${formData.city}`,
              objective: formData.objective || 'Brand Awareness',
              concept: concept
          };
          
          const res = await axios.post('http://localhost:5001/api/ai/video-suggestions', payload);
          if (res.data.success && res.data.data.videoIdeas) {
              setVideoIdeas(prev => ({ ...prev, [index]: res.data.data.videoIdeas }));
          }

          const query = `${formData.businessType} ${concept.split(' ').slice(0,2).join(' ')}`;
          const stockRes = await axios.get(`http://localhost:5001/api/videos/pexels-search?query=${encodeURIComponent(query)}`);
          if (stockRes.data.success) {
              setSuggestedVideos(prev => ({ ...prev, [index]: stockRes.data.videos }));
          }

      } catch(e) {
          alert("Failed to generate video ideas.");
      }
      setGeneratingVideoIdeas(prev => ({ ...prev, [index]: false }));
  };

  const handleSearchPexels = async (queryToSearch) => {
      const query = queryToSearch || pexelsQuery || formData.businessType;
      if (!query) return;
      setIsSearchingPexels(true);
      try {
          const res = await axios.get(`http://localhost:5001/api/videos/pexels-search?query=${query}`);
          if (res.data.success) {
              setPexelsVideos(res.data.videos);
          }
      } catch (err) {
          alert("Failed to fetch Pexels videos. Ensure your API key is valid in the backend .env file.");
      }
      setIsSearchingPexels(false);
  };

  const handleDownloadScript = (post) => {
      const scriptLines = post.videoDetails?.script?.map(s => `[${s.time || '0:00'}] ${s.visual || 'Scene text'}`) || [];
      const content = `Campaign Idea: ${post.concept}\n\n--- AI Script Guide ---\n\n${scriptLines.join('\n')}`;
      
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `AI_Script_${post.concept.substring(0, 15).replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
  };

  const handleGenerateCreativePost = async () => {
      if (!creativePostForm.brandName || !creativePostForm.targetAudience) {
          alert("Please fill out the Brand Name and Target Audience fields.");
          return;
      }
      
      setCreativePostResult(null); 
      setIsGeneratingCreativePost(true);
      try {
          const res = await axios.post('http://localhost:5001/api/ai/generate-creative-post', {
              ...creativePostForm,
              generateMultiple: true 
          });
          if (res.data) {
              setCreativePostResult(res.data);
          }
      } catch (err) {
          alert("Failed to generate creative post.");
      }
      setIsGeneratingCreativePost(false);
  };

  const handleAutoDetectCompetitors = async () => {
      if (!formData.businessType) {
          alert("Please enter a Business Type in Step 1 first!");
          return;
      }
      
      setIsDetectingCompetitors(true);
      try {
          const res = await axios.post('http://localhost:5001/api/ai/suggest-competitors', {
              businessType: formData.businessType,
              city: formData.city || 'Local Area',
              country: formData.country || 'Sri Lanka'
          });
          
          if (res.data.success) {
              setFormData(prev => ({
                  ...prev,
                  competitors: res.data.competitorsString
              }));
          }
      } catch (err) {
          alert("Failed to auto-detect competitors.");
      }
      setIsDetectingCompetitors(false);
  };

  const handleCurrencyChange = async (newCurrency) => {
      setDisplayCurrency(newCurrency);
      try {
          const res = await axios.get(`http://localhost:5001/api/pricing/convert?currency=${newCurrency}`);
          if(res.data.success) {
              setExchangeRate(res.data.rate);
          } else {
              setExchangeRate(1);
          }
      } catch (err) { console.error("Currency convert failed"); }
  };

  const formatPrice = (amount) => {
      const num = Number(String(amount).replace(/,/g, '')) || 0;
      return (num * exchangeRate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  };

  const handleSubmitStrategy = async (e) => {
    e.preventDefault();
    setLoading(true);
    setDisplayCurrency(formData.currency); 
    setExchangeRate(1); 
    const combinedDesc = `${formData.businessType} offering ${formData.seasonal}. Tone: ${formData.brandTone}. USP: ${formData.uniqueSellingPoint}. Competitors: ${formData.competitors}`;
    const combinedLocation = `${formData.city}, ${formData.province}, ${formData.country}`;
    
    try {
      const res = await axios.post('http://localhost:5001/api/generate-recommendation', {
        ...formData, audienceLocation: combinedLocation, userId: currentUser.id, businessDescription: combinedDesc, channels: formData.channels.join(', ')
      });
      setResult(res.data.data); 
      setCurrentView('result');
      setWizardStep(1);
      setDetailedPosts({});
      setGeneratingDetailedPosts({});
      setCreativeConfigs({});
      setVideoConfigs({});
      setVideoIdeas({});
      setGeneratingVideoIdeas({});
      setSuggestedVideos({});
      setPexelsVideos([]);
      setCreativePostResult(null);
    } catch (err) { alert("Failed to connect to AI engine."); }
    setLoading(false);
    setLoadingProgress(100);
  };

  const viewHistoryItem = (item) => {
    try {
      const parsedData = JSON.parse(item.ai_generated_content);
      setResult(parsedData);
      setFormData(prev => ({ 
          ...prev, 
          currency: item.currency || 'LKR',
          businessType: item.business_type || 'Business',
          channels: item.preferred_channels ? item.preferred_channels.split(',').map(c => c.trim()) : prev.channels
      })); 
      setDisplayCurrency(item.currency || 'LKR');
      setExchangeRate(1); 
      setCurrentView('result');
      setResultTab('strategy');
      setDetailedPosts({});
      setGeneratingDetailedPosts({});
      setCreativeConfigs({});
      setVideoConfigs({});
      setVideoIdeas({});
      setGeneratingVideoIdeas({});
      setSuggestedVideos({});
      setPexelsVideos([]);
      setCreativePostResult(null);
    } catch(e) { alert("Error loading history format."); }
  };

  const handleDelete = async (profileId) => {
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;
    try {
      await axios.delete(`http://localhost:5001/api/history/${profileId}`);
      fetchHistory(); 
      if (currentView === 'history') { setCurrentView('dashboard'); }
    } catch (err) { alert("Failed to delete campaign."); }
  };

  const viewPerformance = async (item) => {
    try {
      const res = await axios.get(`http://localhost:5001/api/performance/${item.profile_id}`);
      setPerformanceData(res.data.data);
      setActiveCampaign(item);
      setCurrentView('performance');
    } catch (error) { alert("Error fetching performance data."); }
  };

  const handleCopyText = (text) => { navigator.clipboard.writeText(text); alert('Content copied to clipboard!'); };

  const handleDownloadCSV = () => {
    if (!result?.budgetAllocation?.allocations) return;
    const headers = ['Platform', 'Allocated Amount', 'Reasoning'];
    const rows = result.budgetAllocation.allocations.map(a => 
      `${a.platform},${a.allocatedAmount},"${a.reasoning ? a.reasoning.replace(/"/g, '""') : ''}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "social_ai_budget_allocation.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = () => {
    const originalTitle = document.title;
    document.title = `Marketing_Strategy_${(formData.businessType || 'Campaign').replace(/\s+/g, '_')}`;
    window.print();
    document.title = originalTitle;
  };

  const Header = () => (
    <header className="flex justify-between items-center py-4 px-8 sticky top-0 z-50 transition-colors duration-300 no-print">
      <div onClick={() => setCurrentView('dashboard')}><Logo /></div>
      <div className="flex items-center gap-6">
        <span className={`text-sm font-bold cursor-pointer transition ${currentView === 'history' ? 'text-[#F97316] border-b-2 border-[#F97316] pb-1' : 'text-slate-400 hover:text-[#F97316]'}`} onClick={() => setCurrentView('history')}>History</span>
        
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.2)] transition shadow-inner border border-[rgba(255,255,255,0.1)]" title="Toggle Theme">
          {isDarkMode ? (
            <svg className="w-5 h-5 text-[#EA580C]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
          ) : (
            <svg className="w-5 h-5 text-[#4B5563]" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
          )}
        </button>

        <div className="flex items-center gap-3 cursor-pointer bg-[rgba(255,255,255,0.05)] p-2 rounded-xl transition border border-[rgba(255,255,255,0.1)] hover:border-[#F97316]" onClick={() => setCurrentView('profile')}>
          <div className="w-9 h-9 bg-gradient-to-tr from-[#F97316] to-[#4B5563] rounded-full flex items-center justify-center text-[#F8FAFC] font-black shadow-[0_4px_10px_rgba(249,115,22,0.3)]">
            {currentUser?.username?.charAt(0).toUpperCase() || 'U'}
          </div>
          <span className="text-sm font-bold text-[var(--color-text)] font-['Montserrat'] uppercase">{currentUser?.username} ▾</span>
        </div>
        <button onClick={handleLogout} title="Log Out" className="p-2 text-[#EA580C] hover:text-[#F97316] hover:bg-[rgba(255,255,255,0.1)] rounded-xl transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
        </button>
      </div>
    </header>
  );

  if (currentView === 'auth') {
    return (
      <Auth 
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isRegistering={isRegistering}
        setIsRegistering={setIsRegistering}
        handleAuth={handleAuth}
        handleAuthChange={handleAuthChange}
      />
    );
  }

  return (
    <div className={`min-h-screen relative app-theme transition-colors duration-500 font-['Montserrat'] ${isDarkMode ? 'dark-theme' : ''}`}>
      
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070&auto=format&fit=crop" 
          alt="Marketing Analytics Background" 
          className={`w-full h-full object-cover transition-opacity duration-500 ${isDarkMode ? 'opacity-20 mix-blend-lighten' : 'opacity-10 mix-blend-multiply'}`} 
        />
        <div className={`absolute inset-0 backdrop-blur-[10px] transition-colors duration-500 ${isDarkMode ? 'bg-[#1F2937]/85' : 'bg-[#F3F4F6]/85'}`}></div>
      </div>

      <div className="relative z-10">
        <Header />

        {showVideoModal && (
            <div className="fixed inset-0 z-[100] bg-[#1F2937]/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
                <div className="bg-[rgba(31,41,55,0.8)] p-4 rounded-3xl max-w-4xl w-full shadow-[0_4px_30px_rgba(249,115,22,0.15)] flex flex-col border border-[rgba(249,115,22,0.3)]">
                    <div className="flex justify-between items-center mb-4 px-2 text-white">
                        <h4 className="font-black text-lg font-['Montserrat'] text-[#F97316]">Video Preview</h4>
                        <button onClick={() => setShowVideoModal(null)} className="text-slate-400 hover:text-[#EA580C] bg-[rgba(255,255,255,0.1)] p-2 rounded-full transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                    <video src={showVideoModal.video_files[0]?.link} poster={showVideoModal.image} controls autoPlay className="w-full rounded-2xl bg-black max-h-[65vh] object-contain shadow-inner border border-[rgba(255,255,255,0.1)]"></video>
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 px-2">
                        <p className="text-sm text-[#9CA3AF] font-medium">Source: <a href={showVideoModal.url} target="_blank" rel="noreferrer" className="text-[#4B5563] hover:text-[#F97316] transition hover:underline font-bold">Pexels</a> | {showVideoModal.user.name}</p>
                        
                        <a href={showVideoModal.video_files[0]?.link} download target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-orange-600 px-8 py-3 rounded-xl shadow-md text-center text-white font-bold">
                            Download Video
                        </a>
                    </div>
                </div>
            </div>
        )}
        
        {currentView === 'dashboard' && (
          <div className="max-w-5xl mx-auto py-16 px-4 animate-fade-in">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-black text-[var(--color-text)] mb-6 tracking-tight font-['Montserrat'] uppercase">
                Welcome to Social AI.<br/>
                <span className="text-[#EA580C]">Ready to begin?</span>
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 mb-10">
                  <button onClick={() => { setFormData(initialFormState); setDetailedPosts({}); setGeneratingDetailedPosts({}); setCreativeConfigs({}); setVideoConfigs({}); setVideoIdeas({}); setGeneratingVideoIdeas({}); setSuggestedVideos({}); setPexelsVideos([]); setCreativePostResult(null); setResultTab('strategy'); setWizardStep(1); setCurrentView('wizard'); }} className="bg-orange-600 px-8 py-4 rounded-xl text-white font-bold animate-pulse-glow">
                    + Create New Campaign
                  </button>
                  <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-slate-200">
                     <span className="text-sm font-bold text-[var(--color-text-muted)] font-['Montserrat'] uppercase">Currency:</span>
                     <select value={displayCurrency} onChange={(e) => handleCurrencyChange(e.target.value)} className="bg-transparent border-none text-[var(--color-text)] px-2 py-1.5 font-bold outline-none text-sm cursor-pointer">
                       <option value="LKR">LKR (Rs.)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="AUD">AUD (A$)</option><option value="INR">INR (₹)</option>
                     </select>
                  </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 mb-12">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center">
                 <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-1 font-['Montserrat']">Total Campaigns</p>
                 <p className="text-3xl font-black text-[#F97316]">{userHistory.length}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center">
                 <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-1 font-['Montserrat']">Top Objective</p>
                 <p className="text-lg font-black text-[#4B5563] mt-2 truncate">{userHistory.length > 0 ? userHistory[0].marketing_objective : 'N/A'}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center">
                 <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-1 font-['Montserrat']">Total Tracked Budget</p>
                 <p className="text-xl font-black text-[#EA580C] mt-2">
                   {displayCurrency} {formatPrice(userHistory.reduce((acc, curr) => acc + Number(String(curr.monthly_budget || 0).replace(/,/g, '')), 0))}
                 </p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center">
                 <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-1 font-['Montserrat']">Top Platform</p>
                 <p className="text-lg font-black text-[#F97316] mt-2">{userHistory.length > 0 && userHistory[0].preferred_channels ? userHistory[0].preferred_channels.split(',')[0] : 'N/A'}</p>
              </div>
            </div>

            <div className="text-left mt-12 border-t border-[rgba(128,128,128,0.2)] pt-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <h3 className="font-black text-2xl text-[var(--color-text)] font-['Montserrat'] uppercase tracking-wide">Campaign History</h3>
                <button onClick={handleAnalyzeDatabase} disabled={isAnalyzingDb} className="bg-orange-600 text-white px-6 py-3 rounded-xl disabled:opacity-50 font-bold">
                    {isAnalyzingDb ? 'Scanning...' : 'Analyze Database'}
                </button>
              </div>

              {dbInsights && (
                 <div className="w-full bg-gradient-to-br rounded-[2rem] p-10 mb-12 animate-fade-in relative text-left border border-[rgba(249,115,22,0.3)] shadow-[0_4px_20px_rgba(249,115,22,0.1)]">
                    <button onClick={() => setDbInsights(null)} className="absolute top-6 right-6 text-[#EA580C] hover:text-[#F97316] bg-[rgba(255,255,255,0.1)] p-2 rounded-full transition" title="Close Analysis">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>

                    <h3 className="text-2xl font-black text-[#F97316] mb-6 flex items-center gap-2 font-['Montserrat'] uppercase tracking-wider">🧠 AI Neural Intelligence</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div>
                          <h4 className="font-bold text-[#EA580C] uppercase tracking-widest text-xs mb-4 font-['Montserrat']">Historical Vectors</h4>
                          <ul className="space-y-3">
                             {dbInsights.trends?.map((trend, i) => (
                                <li key={i} className="bg-[rgba(255,255,255,0.05)] p-4 rounded-xl border border-[rgba(255,255,255,0.1)] text-sm font-medium text-[var(--color-text)]">📈 {trend}</li>
                             ))}
                          </ul>
                       </div>
                       <div>
                          <h4 className="font-bold text-[#EA580C] uppercase tracking-widest text-xs mb-4 font-['Montserrat']">Key Nodes</h4>
                          <ul className="space-y-3">
                             {dbInsights.dataInsights?.map((insight, i) => (
                                <li key={i} className="bg-[rgba(255,255,255,0.05)] p-4 rounded-xl border border-[rgba(255,255,255,0.1)] text-sm font-medium text-[var(--color-text)]">💡 {insight}</li>
                             ))}
                          </ul>
                       </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-[rgba(255,255,255,0.1)]">
                       <h4 className="font-bold text-[#F97316] uppercase tracking-widest text-xs mb-4 font-['Montserrat']">Algorithmic Suggestions</h4>
                       <div className="flex flex-wrap gap-4">
                          <div className="bg-[rgba(31,41,55,0.5)] px-5 py-3 rounded-xl border border-[rgba(249,115,22,0.2)]">
                             <span className="block text-[10px] text-[#EA580C] font-black mb-1 uppercase tracking-widest font-['Montserrat']">Titles</span>
                             <span className="font-semibold text-[var(--color-text)]">{dbInsights.recommendations?.campaignTitles?.join(' | ')}</span>
                          </div>
                          <div className="bg-[rgba(31,41,55,0.5)] px-5 py-3 rounded-xl border border-[rgba(249,115,22,0.2)]">
                             <span className="block text-[10px] text-[#EA580C] font-black mb-1 uppercase tracking-widest font-['Montserrat']">Top Keywords</span>
                             <span className="font-semibold text-[var(--color-text)]">{dbInsights.recommendations?.popularKeywords?.join(', ')}</span>
                          </div>
                          <div className="bg-[rgba(31,41,55,0.5)] px-5 py-3 rounded-xl border border-[rgba(249,115,22,0.2)]">
                             <span className="block text-[10px] text-[#EA580C] font-black mb-1 uppercase tracking-widest font-['Montserrat']">Target Vectors</span>
                             <span className="font-semibold text-[var(--color-text)]">{dbInsights.recommendations?.suggestedPlatforms?.join(', ')}</span>
                          </div>
                       </div>
                       <p className="mt-6 text-sm text-[#F97316] bg-[rgba(0,0,0,0.1)] p-4 rounded-xl border border-[rgba(249,115,22,0.2)] italic font-medium">
                           {dbInsights.recommendations?.budgetRecommendations}
                       </p>
                    </div>
                 </div>
              )}

              {userHistory.length === 0 ? (
                <p className="text-[var(--color-text-muted)] italic bg-white p-8 rounded-3xl border border-slate-200">No campaigns found. Create a new campaign above.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {userHistory.slice(0, 3).map((item, i) => (
                    <div key={i} onClick={() => viewHistoryItem(item)} className="bg-white p-8 rounded-3xl border border-[rgba(128,128,128,0.2)] cursor-pointer hover:border-[#F97316] transition-all group">
                      <p className="font-black text-xl text-[var(--color-text)] group-hover:text-[#F97316] transition mb-2 font-['Montserrat'] uppercase">{item.business_type}</p>
                      <p className="text-sm font-semibold text-[var(--color-text-muted)] mb-4">{item.marketing_objective}</p>
                      <div className="flex justify-between items-center border-t border-[rgba(128,128,128,0.2)] pt-4">
                         <span className="text-[10px] font-black bg-[rgba(249,115,22,0.1)] text-[#F97316] px-3 py-1 rounded-md uppercase tracking-widest border border-[rgba(249,115,22,0.2)]">{item.preferred_channels?.split(',')[0]}</span>
                         <span className="text-[#EA580C] font-black">{displayCurrency} {formatPrice(item.monthly_budget || 0)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {currentView === 'wizard' && (
          <div className="max-w-4xl mx-auto py-10 px-4 animate-fade-in">
            <button onClick={() => setCurrentView('dashboard')} className="text-[#F97316] font-bold mb-8 hover:text-[#EA580C] flex items-center gap-2 transition uppercase tracking-widest font-['Montserrat'] text-xs">← Go Back</button>
            
            <div className="flex items-center justify-center mb-10">
              {[1, 2, 3].map((num) => (
                <React.Fragment key={num}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg font-['Montserrat'] ${wizardStep >= num ? 'bg-gradient-to-r from-[#F97316] to-[#4B5563] text-white shadow-[0_4px_10px_rgba(249,115,22,0.3)] border-none' : 'bg-[rgba(255,255,255,0.05)] text-[var(--color-text-muted)] border border-[rgba(255,255,255,0.2)]'}`}>{num}</div>
                  {num < 3 && <div className={`w-24 h-1 rounded-full ${wizardStep > num ? 'bg-gradient-to-r from-[#4B5563] to-[#F97316]' : 'bg-[rgba(255,255,255,0.1)]'}`}></div>}
                </React.Fragment>
              ))}
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-[rgba(255,255,255,0.1)] relative">
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F97316] to-transparent opacity-50"></div>
              {wizardStep === 1 && (
                <div className="space-y-6 relative z-10">
                  <h2 className="text-3xl font-black text-[var(--color-text)] text-center mb-8 font-['Montserrat'] uppercase tracking-wide">Business Information</h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-3">
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Business Type</label>
                      <input type="text" list="businessTypeOptions" name="businessType" value={formData.businessType} onChange={handleFormChange} placeholder="e.g. Retail, Coffee Shop, Startup..." className="w-full p-4 rounded-xl" required />
                      <datalist id="businessTypeOptions">{businessTypesOptions.map(b => <option key={b} value={b} />)}</datalist>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Unique Selling Proposition (USP)</label>
                      <input type="text" list="uspOptionsList" name="uniqueSellingPoint" placeholder="What makes you stand out?" value={formData.uniqueSellingPoint} onChange={handleFormChange} className="w-full p-4 rounded-xl" />
                      <datalist id="uspOptionsList">{uspOptions.map(u => <option key={u} value={u} />)}</datalist>
                    </div>

                    <div className="md:col-span-1">
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Brand Tone</label>
                      <input type="text" list="brandToneOptionsList" name="brandTone" value={formData.brandTone} onChange={handleFormChange} placeholder="e.g. Professional..." className="w-full p-4 rounded-xl" />
                      <datalist id="brandToneOptionsList">{brandToneOptions.map(t => <option key={t} value={t} />)}</datalist>
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Country</label>
                      <select name="country" value={formData.country} onChange={handleFormChange} className="w-full p-4 rounded-xl cursor-pointer">
                        <option value="" disabled>Select Country</option>
                        {globalCountries.length === 0 ? <option value="Loading...">Loading...</option> : globalCountries.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Province/State</label>
                      <select name="province" value={formData.province} onChange={handleFormChange} className="w-full p-4 rounded-xl cursor-pointer">
                        <option value="" disabled>Select State</option>
                        {globalProvinces.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">City</label>
                      <input type="text" list="cityOptionsList" name="city" value={formData.city} onChange={handleFormChange} placeholder="Select city" className="w-full p-4 rounded-xl" />
                      <datalist id="cityOptionsList">{globalCities.map(city => <option key={city} value={city} />)}</datalist>
                    </div>

                    <div className="md:col-span-1">
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Target Age Range</label>
                      <div className="flex gap-2">
                        <input type="number" name="ageMin" placeholder="Min" value={formData.ageMin} onChange={handleFormChange} className="w-1/2 p-4 rounded-xl" required />
                        <input type="number" name="ageMax" placeholder="Max" value={formData.ageMax} onChange={handleFormChange} className="w-1/2 p-4 rounded-xl" required />
                      </div>
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Currency</label>
                      <select name="currency" value={formData.currency} onChange={handleFormChange} className="w-full p-4 rounded-xl cursor-pointer">
                        <option value="" disabled>Select Currency</option>
                        <option value="LKR">LKR (Rs.)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="AUD">AUD (A$)</option><option value="INR">INR (₹)</option>
                      </select>
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Monthly Budget</label>
                      <input type="number" name="budget" placeholder="Amount" value={formData.budget} onChange={handleFormChange} className="w-full p-4 rounded-xl font-black text-[#F97316]" required />
                    </div>
                  </div>
                  <div className="flex justify-end mt-10">
                    <button onClick={() => setWizardStep(2)} className="bg-orange-600 text-white px-10 py-4 rounded-xl font-bold">Next Step</button>
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-6 relative z-10">
                  <h2 className="text-3xl font-black text-[var(--color-text)] text-center mb-8 font-['Montserrat'] uppercase tracking-wide">Goals & Platforms</h2>
                  <div>
                    <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-4 font-['Montserrat']">Marketing Objective</label>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {objectiveOptions.map(obj => (
                        <label key={obj} className={`flex items-center justify-center text-center p-4 border rounded-xl transition cursor-pointer ${formData.objective === obj ? 'bg-[rgba(249,115,22,0.1)] border-[#F97316] shadow-[0_4px_10px_rgba(249,115,22,0.1)]' : 'border-[rgba(128,128,128,0.2)] hover:border-[rgba(255,255,255,0.4)]'}`}>
                          <input type="radio" name="objective" value={obj} checked={formData.objective === obj} onChange={handleFormChange} className="hidden" />
                          <span className={`font-bold text-sm ${formData.objective === obj ? 'text-[#F97316]' : 'text-[var(--color-text)]'}`}>{obj}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-4 mt-8 font-['Montserrat']">Preferred Platforms</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.keys(SocialIcons).map(channel => (
                        <label key={channel} className={`flex flex-col items-center gap-3 cursor-pointer border p-5 rounded-2xl transition ${formData.channels.includes(channel) ? 'bg-[rgba(234,88,12,0.05)] border-[#EA580C] shadow-[0_4px_10px_rgba(234,88,12,0.1)]' : 'border-[rgba(128,128,128,0.2)] hover:border-[rgba(255,255,255,0.4)]'}`}>
                          <input type="checkbox" name="channels" value={channel} checked={formData.channels.includes(channel)} onChange={handleFormChange} className="hidden" />
                          <div className={`transition ${formData.channels.includes(channel) ? 'scale-110 filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.3)]' : 'opacity-60'}`}>
                              {SocialIcons[channel]}
                          </div>
                          <span className={`font-bold text-sm ${formData.channels.includes(channel) ? 'text-[#EA580C]' : 'text-[var(--color-text)]'}`}>{channel}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between mt-10">
                    <button onClick={() => setWizardStep(1)} className="border border-[rgba(255,255,255,0.2)] text-[var(--color-text-muted)] px-10 py-4 rounded-xl font-bold hover:bg-[rgba(255,255,255,0.05)] transition font-['Montserrat'] uppercase tracking-widest text-xs">Back</button>
                    <button onClick={() => setWizardStep(3)} className="bg-orange-600 text-white px-10 py-4 rounded-xl font-bold">Next Step</button>
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-6 relative z-10">
                  <h2 className="text-3xl font-black text-[var(--color-text)] text-center mb-8 font-['Montserrat'] uppercase tracking-wide">Market & Seasonal Info</h2>
                  <div>
                    <div className="flex justify-between items-end mb-2">
                        <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest font-['Montserrat']">Competitors</label>
                        <button 
                            onClick={handleAutoDetectCompetitors} 
                            disabled={isDetectingCompetitors}
                            className="text-[10px] bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white px-3 py-1.5 rounded-lg font-bold shadow-md hover:shadow-lg transition disabled:opacity-50 flex items-center gap-1"
                        >
                            {isDetectingCompetitors ? 'Detecting...' : '✨ Auto-Detect AI'}
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {competitorSuggestions.map(s => (
                        <span key={s} onClick={() => handleSuggestionClick('competitors', s)} className="text-[10px] bg-[rgba(249,115,22,0.1)] text-[#F97316] px-3 py-1.5 rounded-full cursor-pointer hover:bg-[rgba(249,115,22,0.2)] transition font-bold border border-[#F97316]">+ {s}</span>
                      ))}
                    </div>
                    <textarea name="competitors" placeholder="List any known competitors or use AI Auto-Detect..." value={formData.competitors} onChange={handleFormChange} className="w-full p-4 rounded-xl h-32"></textarea>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 mt-4 font-['Montserrat']">Seasonal Events</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                       {seasonalSuggestions.map(s => (
                        <span key={s} onClick={() => handleSuggestionClick('seasonal', s)} className="text-[10px] bg-[rgba(234,88,12,0.1)] text-[#EA580C] px-3 py-1.5 rounded-full cursor-pointer hover:bg-[rgba(234,88,12,0.2)] transition font-bold border border-[#EA580C]">+ {s}</span>
                      ))}
                    </div>
                    <textarea name="seasonal" placeholder="List any upcoming events or holidays..." value={formData.seasonal} onChange={handleFormChange} className="w-full p-4 rounded-xl h-32"></textarea>
                  </div>

                  <div className="flex justify-between mt-10">
                    <button onClick={() => setWizardStep(2)} disabled={loading} className="border border-[rgba(255,255,255,0.2)] text-[var(--color-text-muted)] px-10 py-4 rounded-xl font-bold hover:bg-[rgba(255,255,255,0.05)] transition font-['Montserrat'] uppercase tracking-widest text-xs disabled:opacity-50">Back</button>
                    
                    {!loading ? (
                      <button onClick={handleSubmitStrategy} className="bg-orange-600 text-white px-10 py-4 rounded-xl font-bold animate-pulse-glow">Generate Strategy</button>
                    ) : (
                      <div className="w-full md:w-1/2 p-4 bg-[rgba(31,41,55,0.6)] border border-[#F97316] rounded-xl text-center animate-fade-in shadow-[0_4px_15px_rgba(249,115,22,0.1)]">
                        <div className="flex items-center justify-center gap-3 mb-3">
                          <svg className="animate-spin h-5 w-5 text-[#F97316]" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                          <span className="text-[#F97316] font-black font-['Montserrat'] uppercase tracking-widest text-xs">{loadingText}</span>
                        </div>
                        <div className="w-full bg-[rgba(255,255,255,0.1)] rounded-full h-1 overflow-hidden">
                          <div className="bg-gradient-to-r from-[#4B5563] to-[#F97316] h-1 rounded-full transition-all duration-500 ease-out" style={{ width: `${loadingProgress}%` }}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {currentView === 'result' && result && (
          <div className="max-w-[1400px] mx-auto py-8 px-4 animate-fade-in">
            <div className="flex justify-between items-center mb-8 no-print">
              <button onClick={() => setCurrentView('dashboard')} className="text-[#F97316] font-bold hover:text-[#EA580C] flex items-center gap-2 transition uppercase tracking-widest font-['Montserrat'] text-xs">← Go Back</button>
              <div className="flex gap-4 items-center">
                 <select value={displayCurrency} onChange={(e) => handleCurrencyChange(e.target.value)} className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] px-4 py-2 rounded-lg font-bold outline-none cursor-pointer hover:border-[#F97316] transition">
                   <option value="LKR">LKR (Rs.)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="AUD">AUD (A$)</option><option value="INR">INR (₹)</option>
                 </select>
                 <button onClick={handleDownloadPDF} className="bg-orange-600 text-white font-bold px-6 py-2 rounded-lg flex items-center gap-2">
                    Download PDF 📥
                 </button>
              </div>
            </div>
            
            <div className="text-center mb-10">
              <span className="bg-[rgba(249,115,22,0.1)] text-[#F97316] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-3 inline-block border border-[#F97316] shadow-[0_2px_8px_rgba(249,115,22,0.2)]">AI Generated</span>
              <h2 className="text-4xl md:text-5xl font-black text-[var(--color-text)] tracking-tight font-['Montserrat'] uppercase">Marketing Strategy</h2>
            </div>
            
            <div className="flex flex-wrap bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] p-1.5 rounded-2xl mb-8 mx-auto max-w-4xl font-black font-['Montserrat'] tracking-widest text-xs uppercase no-print">
              <button onClick={() => setResultTab('strategy')} className={`flex-1 py-3 rounded-xl transition ${resultTab === 'strategy' ? 'bg-gradient-to-r from-[#4B5563] to-[#F97316] text-white shadow-[0_4px_10px_rgba(249,115,22,0.2)]' : 'text-[var(--color-text-muted)] hover:text-[#F97316]'}`}>Strategy</button>
              <button onClick={() => setResultTab('creativeStudio')} className={`flex-1 py-3 rounded-xl transition flex justify-center items-center gap-2 ${resultTab === 'creativeStudio' ? 'bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white shadow-[0_4px_10px_rgba(234,88,12,0.2)]' : 'text-[var(--color-text-muted)] hover:text-[#EA580C]'}`}>Creative Studio</button>
              <button onClick={() => setResultTab('videoStudio')} className={`flex-1 py-3 rounded-xl transition flex justify-center items-center gap-2 ${resultTab === 'videoStudio' ? 'bg-gradient-to-r from-[#EA580C] to-[#4B5563] text-white shadow-[0_4px_10px_rgba(75,85,99,0.2)]' : 'text-[var(--color-text-muted)] hover:text-[#4B5563]'}`}>Video Studio</button>
              <button onClick={() => setResultTab('budget')} className={`flex-1 py-3 rounded-xl transition ${resultTab === 'budget' ? 'bg-gradient-to-r from-[#F97316] to-[#4B5563] text-white shadow-[0_4px_10px_rgba(249,115,22,0.2)]' : 'text-[var(--color-text-muted)] hover:text-[#F97316]'}`}>Budget & Analytics</button>
            </div>

            <Strategy 
                result={result} 
                formData={formData} 
                isVisible={resultTab === 'strategy'} 
            />

            <CreativeStudio 
                result={result}
                isVisible={resultTab === 'creativeStudio'}
                detailedPosts={detailedPosts}
                generatingDetailedPosts={generatingDetailedPosts}
                creativeConfigs={creativeConfigs}
                updateCreativeConfig={updateCreativeConfig}
                handleCopyText={handleCopyText}
                handleGenerateFullPost={handleGenerateFullPost}
                creativePostForm={creativePostForm}
                setCreativePostForm={setCreativePostForm}
                handleGenerateCreativePost={handleGenerateCreativePost}
                isGeneratingCreativePost={isGeneratingCreativePost}
                creativePostResult={creativePostResult}
            />

            <VideoStudio 
                result={result}
                isVisible={resultTab === 'videoStudio'}
                videoConfigs={videoConfigs}
                updateVideoConfig={updateVideoConfig}
                handleDownloadScript={handleDownloadScript}
                handleGenerateVideoIdeas={handleGenerateVideoIdeas}
                generatingVideoIdeas={generatingVideoIdeas}
                videoIdeas={videoIdeas}
                suggestedVideos={suggestedVideos}
                setShowVideoModal={setShowVideoModal}
                formData={formData}
                pexelsQuery={pexelsQuery}
                setPexelsQuery={setPexelsQuery}
                handleSearchPexels={handleSearchPexels}
                isSearchingPexels={isSearchingPexels}
                pexelsVideos={pexelsVideos}
            />

            <BudgetAnalytics 
                result={result}
                isVisible={resultTab === 'budget'}
                displayCurrency={displayCurrency}
                formatPrice={formatPrice}
                handleDownloadCSV={handleDownloadCSV}
            />
            
          </div>
        )}

        {currentView === 'history' && (
          <div className="max-w-6xl mx-auto py-10 px-4 animate-fade-in">
            <div className="flex justify-between items-center mb-10">
               <button onClick={() => setCurrentView('dashboard')} className="text-[#F97316] font-bold hover:text-[#EA580C] flex items-center gap-2 transition uppercase tracking-widest font-['Montserrat'] text-xs">← Go Back</button>
               <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-[rgba(128,128,128,0.2)]">
                  <span className="text-xs font-black text-[var(--color-text-muted)] hidden md:inline font-['Montserrat'] uppercase tracking-widest">Currency:</span>
                  <select value={displayCurrency} onChange={(e) => handleCurrencyChange(e.target.value)} className="bg-transparent border-none text-[var(--color-text)] px-2 py-1.5 font-bold outline-none text-sm cursor-pointer">
                    <option value="LKR">LKR (Rs.)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="AUD">AUD (A$)</option><option value="INR">INR (₹)</option>
                  </select>
               </div>
            </div>
            <h2 className="text-4xl font-black text-[var(--color-text)] text-center mb-10 tracking-tight font-['Montserrat'] uppercase">Campaign Archive</h2>

            {userHistory.length === 0 ? <p className="text-center text-[var(--color-text-muted)] font-medium bg-white p-8 rounded-3xl border border-[rgba(128,128,128,0.2)] max-w-md mx-auto">No campaigns saved yet.</p> : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {userHistory.map((item, i) => {
                  const dateObj = new Date(item.created_at);
                  const dateStr = `${dateObj.toLocaleString('default', { month: 'long' })} ${dateObj.getDate()}, ${dateObj.getFullYear()}`;
                  return (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-[rgba(128,128,128,0.2)] flex flex-col hover:border-[#EA580C] transition group">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-black text-xl text-[var(--color-text)] group-hover:text-[#EA580C] transition font-['Montserrat'] uppercase">{item.business_type}</h4>
                      </div>
                      <p className="text-[9px] text-[var(--color-text-muted)] font-black uppercase tracking-widest mb-4 border-b border-[rgba(128,128,128,0.2)] pb-2 font-['Montserrat']">Created: {dateStr}</p>
                      <p className="text-sm font-semibold text-[var(--color-text-muted)] mb-6 space-y-1">
                        <span className="block"><strong className="text-[var(--color-text)]">Objective:</strong> {item.marketing_objective}</span>
                        <span className="block"><strong className="text-[var(--color-text)]">Platform:</strong> {item.preferred_channels?.split(',')[0]}</span>
                        <span className="block"><strong className="text-[var(--color-text)]">Budget:</strong> {displayCurrency} {formatPrice(item.monthly_budget)}</span>
                      </p>
                      
                      <div className="flex flex-col gap-2 mt-auto">
                        <button onClick={() => viewHistoryItem(item)} className="w-full bg-[rgba(31,41,55,0.8)] text-[#F97316] border border-[#F97316] font-black py-2.5 rounded-xl hover:bg-[#F97316] hover:text-[#1F2937] transition text-[10px] tracking-widest uppercase font-['Montserrat']">View Details</button>
                        
                        <button onClick={() => viewPerformance(item)} className="w-full bg-[rgba(234,88,12,0.1)] text-[#EA580C] border border-[#EA580C] font-black py-2.5 rounded-xl hover:bg-[rgba(234,88,12,0.2)] transition text-[10px] tracking-widest uppercase font-['Montserrat']">
                          View Performance 📈
                        </button>

                        <div className="flex gap-2">
                          <button onClick={() => { viewHistoryItem(item); setTimeout(() => handleDownloadPDF(), 500); }} className="flex-1 border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-[var(--color-text)] font-black py-2 rounded-xl hover:bg-[rgba(255,255,255,0.1)] transition text-[10px] tracking-widest uppercase font-['Montserrat']">PDF 📥</button>
                          <button onClick={() => handleDelete(item.profile_id)} className="flex-1 border border-red-500/50 bg-red-500/10 text-red-500 font-black py-2 rounded-xl hover:bg-red-500/20 transition text-[10px] tracking-widest uppercase font-['Montserrat']">Delete 🗑</button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {currentView === 'performance' && activeCampaign && (
          <div className="max-w-5xl mx-auto py-10 px-4 animate-fade-in">
            <div className="flex justify-between items-center mb-8">
               <button onClick={() => setCurrentView('history')} className="text-[#F97316] font-bold hover:text-[#EA580C] flex items-center gap-2 transition uppercase tracking-widest font-['Montserrat'] text-xs">← Back to History</button>
               <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-[rgba(128,128,128,0.2)]">
                  <span className="text-xs font-black text-[var(--color-text-muted)] hidden md:inline font-['Montserrat'] uppercase tracking-widest">Currency:</span>
                  <select value={displayCurrency} onChange={(e) => handleCurrencyChange(e.target.value)} className="bg-transparent border-none text-[var(--color-text)] px-2 py-1.5 font-bold outline-none text-sm cursor-pointer">
                    <option value="LKR">LKR (Rs.)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="AUD">AUD (A$)</option><option value="INR">INR (₹)</option>
                  </select>
               </div>
            </div>
            
            <div className="text-center mb-10">
               <span className="bg-[rgba(239,68,68,0.1)] text-red-500 border border-red-500/30 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-3 inline-block shadow-[0_4px_10px_rgba(239,68,68,0.2)] animate-pulse font-['Montserrat']">Performance Tracking</span>
               <h2 className="text-4xl font-black text-[var(--color-text)] tracking-tight font-['Montserrat'] uppercase">{activeCampaign.business_type} Campaign</h2>
               <p className="text-[var(--color-text-muted)] font-bold mt-2 font-['Montserrat'] text-xs tracking-widest uppercase">Objective: {activeCampaign.marketing_objective}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
               <div className="bg-white p-6 rounded-3xl border border-[rgba(128,128,128,0.2)] text-center">
                  <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Total Impressions (7d)</p>
                  <p className="text-3xl font-black text-[#F97316] text-shadow-sm">{performanceData.reduce((acc, curr) => acc + curr.impressions, 0).toLocaleString()}</p>
               </div>
               <div className="bg-white p-6 rounded-3xl border border-[rgba(128,128,128,0.2)] text-center">
                  <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Total Clicks (7d)</p>
                  <p className="text-3xl font-black text-[#4B5563] text-shadow-sm">{performanceData.reduce((acc, curr) => acc + curr.clicks, 0).toLocaleString()}</p>
               </div>
               <div className="bg-white p-6 rounded-3xl border border-[rgba(128,128,128,0.2)] text-center">
                  <p className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest mb-2 font-['Montserrat']">Total Spend (7d)</p>
                  <p className="text-3xl font-black text-[#EA580C] text-shadow-sm">{displayCurrency} {formatPrice(performanceData.reduce((acc, curr) => acc + curr.spend, 0))}</p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-[rgba(128,128,128,0.2)]">
               <h3 className="font-black text-[var(--color-text-muted)] uppercase tracking-widest text-[10px] mb-6 text-center font-['Montserrat']">7-Day Performance Trends</h3>
               <div className="w-full h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.2)" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 10, fontFamily: 'Montserrat'}} />
                      <YAxis yAxisId="left" orientation="left" stroke="#F97316" axisLine={false} tickLine={false} tick={{fontSize: 10, fontFamily: 'Montserrat'}} />
                      <YAxis yAxisId="right" orientation="right" stroke="#4B5563" axisLine={false} tickLine={false} tick={{fontSize: 10, fontFamily: 'Montserrat'}} />
                      <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: 'rgba(31,41,55,0.9)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px solid rgba(249,115,22,0.3)', color: '#F8FAFC', boxShadow: '0 4px 10px rgba(249,115,22,0.1)'}} />
                      <Legend wrapperStyle={{paddingTop: '20px', fontFamily: 'Montserrat', fontSize: '10px'}} />
                      <Line yAxisId="left" type="monotone" dataKey="impressions" name="Impressions" stroke="#F97316" strokeWidth={3} dot={{r: 4, fill: '#1F2937', stroke: '#F97316', strokeWidth: 2}} activeDot={{r: 8, fill: '#F97316', shadow: '0 4px 10px rgba(249,115,22,0.4)'}} />
                      <Line yAxisId="right" type="monotone" dataKey="clicks" name="Clicks" stroke="#4B5563" strokeWidth={3} dot={{r: 4, fill: '#1F2937', stroke: '#4B5563', strokeWidth: 2}} activeDot={{r: 8, fill: '#4B5563', shadow: '0 4px 10px rgba(75,85,99,0.4)'}} />
                    </LineChart>
                  </ResponsiveContainer>
               </div>
            </div>
          </div>
        )}

        {currentView === 'profile' && (
          <div className="max-w-2xl mx-auto py-10 px-4 animate-fade-in">
            <button onClick={() => setCurrentView('dashboard')} className="text-[#F97316] font-bold mb-8 hover:text-[#EA580C] flex items-center gap-2 transition uppercase tracking-widest font-['Montserrat'] text-xs">← Go Back</button>
            <h2 className="text-4xl font-black text-[var(--color-text)] text-center mb-10 tracking-tight font-['Montserrat'] uppercase">Profile Settings</h2>
            
            <div className="bg-white p-10 rounded-[2rem] border border-[rgba(128,128,128,0.2)] space-y-10">
              <div className="border border-[rgba(128,128,128,0.2)] p-8 rounded-2xl relative bg-[rgba(0,0,0,0.02)]">
                <span className="absolute -top-3 left-6 bg-[var(--glass-bg)] px-3 text-[10px] font-black text-[#EA580C] uppercase tracking-widest font-['Montserrat'] border border-[rgba(128,128,128,0.2)] rounded">User Details</span>
                <div className="space-y-6 mt-2">
                  <div>
                    <label className="text-[10px] font-black text-[var(--color-text-muted)] block mb-2 uppercase tracking-widest font-['Montserrat']">Username</label>
                    <div className="flex items-center border border-[rgba(128,128,128,0.3)] rounded-xl p-3 bg-[rgba(255,255,255,0.05)]">
                      <input type="text" readOnly value={currentUser?.username || ''} className="w-full outline-none font-bold text-[var(--color-text)] bg-transparent border-none" />
                      <span className="text-[#F97316]">👤</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[var(--color-text-muted)] block mb-2 uppercase tracking-widest font-['Montserrat']">Email Address</label>
                    <div className="flex items-center border border-[rgba(128,128,128,0.3)] rounded-xl p-3 bg-[rgba(255,255,255,0.05)]">
                      <input type="email" readOnly value={currentUser?.email || ''} className="w-full outline-none font-bold text-[var(--color-text)] bg-transparent border-none" />
                      <span className="text-[#EA580C]">✉️</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[rgba(128,128,128,0.2)] p-8 rounded-2xl relative bg-[rgba(0,0,0,0.02)]">
                <span className="absolute -top-3 left-6 bg-[var(--glass-bg)] px-3 text-[10px] font-black text-[#F97316] uppercase tracking-widest font-['Montserrat'] border border-[rgba(128,128,128,0.2)] rounded">Security</span>
                {!showPasswordChange ? (
                   <div className="flex justify-between items-center">
                     <span className="font-bold text-[var(--color-text)] text-sm uppercase tracking-wide font-['Montserrat']">Password Management</span>
                     <button onClick={() => setShowPasswordChange(true)} className="bg-orange-600 text-white font-bold px-6 py-3 rounded-xl">Update</button>
                   </div>
                ) : (
                   <div className="space-y-4 animate-fade-in">
                     <div>
                       <label className="text-[10px] font-black text-[var(--color-text-muted)] block mb-2 uppercase tracking-widest font-['Montserrat']">Current Password</label>
                       <input type="password" placeholder="••••••••" className="w-full p-3 rounded-xl" />
                     </div>
                     <div>
                       <label className="text-[10px] font-black text-[var(--color-text-muted)] block mb-2 uppercase tracking-widest font-['Montserrat']">New Password</label>
                       <input type="password" placeholder="••••••••" className="w-full p-3 rounded-xl" />
                     </div>
                     <div className="flex gap-3 pt-2">
                       <button onClick={() => setShowPasswordChange(false)} className="bg-orange-600 text-white font-bold px-6 py-3 rounded-xl">Save</button>
                       <button onClick={() => setShowPasswordChange(false)} className="border border-[rgba(255,255,255,0.2)] text-[var(--color-text-muted)] px-6 py-3 rounded-xl font-bold hover:bg-[rgba(255,255,255,0.05)] transition font-['Montserrat'] uppercase text-[10px] tracking-widest">Cancel</button>
                     </div>
                   </div>
                )}
              </div>

              <div className="border border-[rgba(128,128,128,0.2)] p-8 rounded-2xl relative flex justify-between items-center bg-[rgba(0,0,0,0.02)]">
                <span className="absolute -top-3 left-6 bg-[var(--glass-bg)] px-3 text-[10px] font-black text-[#4B5563] uppercase tracking-widest font-['Montserrat'] border border-[rgba(128,128,128,0.2)] rounded">Subscription</span>
                <span className="font-bold text-[var(--color-text)] text-sm uppercase tracking-wide font-['Montserrat']">User Role:</span>
                <span className="bg-[rgba(75,85,99,0.1)] text-[#4B5563] border border-[#4B5563]/30 px-5 py-2 rounded-lg font-black tracking-widest font-['Montserrat'] uppercase text-xs">Basic User</span>
              </div>
            </div>
            
            <div className="flex justify-center mt-10">
              <button onClick={handleLogout} className="bg-[rgba(239,68,68,0.1)] text-red-500 border border-red-500/30 px-10 py-4 rounded-xl font-black hover:bg-[rgba(239,68,68,0.2)] transition shadow-[0_4px_10px_rgba(239,68,68,0.1)] uppercase font-['Montserrat'] tracking-widest">Log Out</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;