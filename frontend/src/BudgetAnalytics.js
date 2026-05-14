import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area } from 'recharts';

const COLORS = ['#F97316', '#4B5563', '#EA580C', '#6B7280', '#FB923C', '#9CA3AF'];

const BudgetAnalytics = ({ result, isVisible, displayCurrency, formatPrice, handleDownloadCSV }) => {
  return (
    <div className={`${isVisible ? 'block' : 'hidden print:block'}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 space-y-6">
          <div className="flex justify-between items-end border-b border-[rgba(128,128,128,0.2)] pb-3 mb-6">
            <h3 className="text-2xl font-black text-[var(--color-text)] flex items-center gap-2 font-['Montserrat'] uppercase tracking-wide">Budget & Expected Results</h3>
            <button onClick={handleDownloadCSV} className="text-[10px] font-black text-[#F97316] bg-[rgba(249,115,22,0.1)] border border-[#F97316] px-4 py-2 rounded-lg transition no-print font-['Montserrat'] uppercase tracking-widest hover:bg-[rgba(249,115,22,0.2)]">Export CSV</button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-3xl border border-[rgba(128,128,128,0.2)] flex flex-col">
                <h4 className="font-black text-[var(--color-text-muted)] uppercase tracking-widest text-[10px] mb-6 text-center font-['Montserrat']">Budget Allocation</h4>
                {result.budgetAllocation?.allocations?.length > 0 ? (
                  <>
                    <div className="flex-grow min-h-[250px] font-semibold text-sm">
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie data={result.budgetAllocation.allocations.map(a => ({...a, allocatedAmount: Number(String(a.allocatedAmount).replace(/,/g, '')) || 0}))} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={4} dataKey="allocatedAmount" nameKey="platform">
                            {result.budgetAllocation.allocations.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />)}
                          </Pie>
                          <Tooltip formatter={(val) => `${displayCurrency} ${formatPrice(val)}`} />
                          <Legend verticalAlign="bottom" height={36} wrapperStyle={{fontFamily: 'Montserrat', fontSize: '10px'}} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[rgba(128,128,128,0.2)] text-center bg-[rgba(0,0,0,0.1)] rounded-xl p-3 border border-[rgba(255,255,255,0.05)]">
                      <p className="font-black text-2xl text-[#4B5563] font-['Montserrat']">Total: {displayCurrency} {formatPrice(result.budgetAllocation?.totalBudget)}</p>
                    </div>
                  </>
                ) : (
                  <div className="flex-grow flex items-center justify-center text-[var(--color-text-muted)] font-bold h-[250px] bg-[rgba(0,0,0,0.05)] rounded-xl border border-dashed border-[rgba(128,128,128,0.3)] font-['Montserrat'] text-xs tracking-widest">DATA UNAVAILABLE</div>
                )}
              </div>

              <div className="bg-white p-8 rounded-3xl border border-[rgba(128,128,128,0.2)] flex flex-col">
                <h4 className="font-black text-[var(--color-text-muted)] uppercase tracking-widest text-[10px] mb-6 text-center font-['Montserrat']">Expected Reach & Clicks</h4>
                {result.engagementMetrics?.length > 0 ? (
                  <div className="flex-grow min-h-[250px] font-semibold">
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={result.engagementMetrics.map(e => ({ ...e, expectedReach: Number(String(e.expectedReach).replace(/,/g, '')) || 0, expectedClicks: Number(String(e.expectedClicks).replace(/,/g, '')) || 0 }))} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                        <XAxis dataKey="platform" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94A3B8', fontFamily: 'Montserrat'}} />
                        <YAxis yAxisId="left" orientation="left" stroke="#F97316" axisLine={false} tickLine={false} width={40} tick={{fontSize: 9, fontFamily: 'Montserrat'}} />
                        <YAxis yAxisId="right" orientation="right" stroke="#4B5563" axisLine={false} tickLine={false} width={40} tick={{fontSize: 9, fontFamily: 'Montserrat'}} />
                        <Tooltip cursor={{fill: 'rgba(249, 115, 22, 0.1)'}} />
                        <Legend iconType="rect" wrapperStyle={{paddingTop: '10px', fontSize: '10px', fontFamily: 'Montserrat'}} />
                        <Bar yAxisId="left" dataKey="expectedReach" name="Expected Reach" fill="#F97316" radius={[4, 4, 0, 0]} barSize={15} />
                        <Bar yAxisId="right" dataKey="expectedClicks" name="Expected Clicks" fill="#4B5563" radius={[4, 4, 0, 0]} barSize={15} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex-grow flex items-center justify-center text-[var(--color-text-muted)] font-bold h-[250px] bg-[rgba(0,0,0,0.05)] rounded-xl border border-dashed border-[rgba(128,128,128,0.3)] font-['Montserrat'] text-xs tracking-widest">DATA UNAVAILABLE</div>
                )}
              </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[rgba(128,128,128,0.2)] flex flex-col mt-6">
            <h4 className="font-black text-[var(--color-text-muted)] uppercase tracking-widest text-[10px] mb-6 text-center font-['Montserrat']">Engagement Trends</h4>
            {result.engagementMetrics?.length > 0 ? (
              <div className="flex-grow min-h-[250px] font-semibold">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={result.engagementMetrics.map(e => ({ ...e, expectedReach: Number(String(e.expectedReach).replace(/,/g, '')) || 0, expectedClicks: Number(String(e.expectedClicks).replace(/,/g, '')) || 0 }))} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F97316" stopOpacity={0.4}/><stop offset="95%" stopColor="#F97316" stopOpacity={0}/></linearGradient>
                      <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4B5563" stopOpacity={0.4}/><stop offset="95%" stopColor="#4B5563" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                    <XAxis dataKey="platform" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94A3B8', fontFamily: 'Montserrat'}} />
                    <YAxis yAxisId="left" orientation="left" stroke="#F97316" axisLine={false} tickLine={false} width={40} tick={{fontSize: 9, fontFamily: 'Montserrat'}} />
                    <YAxis yAxisId="right" orientation="right" stroke="#4B5563" axisLine={false} tickLine={false} width={40} tick={{fontSize: 9, fontFamily: 'Montserrat'}} />
                    <Tooltip cursor={{fill: 'rgba(249, 115, 22, 0.1)'}} />
                    <Legend iconType="circle" wrapperStyle={{paddingTop: '10px', fontSize: '10px', fontFamily: 'Montserrat'}} />
                    <Area yAxisId="left" type="monotone" dataKey="expectedReach" name="Expected Reach" stroke="#F97316" strokeWidth={2} fillOpacity={1} fill="url(#colorReach)" />
                    <Area yAxisId="right" type="monotone" dataKey="expectedClicks" name="Expected Clicks" stroke="#4B5563" strokeWidth={2} fillOpacity={1} fill="url(#colorClicks)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center text-[var(--color-text-muted)] font-bold h-[250px] bg-[rgba(0,0,0,0.05)] rounded-xl border border-dashed border-[rgba(128,128,128,0.3)] font-['Montserrat'] text-xs tracking-widest">DATA UNAVAILABLE</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetAnalytics;