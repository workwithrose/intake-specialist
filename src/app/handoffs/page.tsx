import Image from 'next/image';

export default function HandoffsPage() {
  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10">
      {/* Header & Metrics */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-extrabold tracking-tight text-primary font-headline">Handoff Tracker</h2>
          <p className="text-on-surface-variant text-lg">Monitoring the pulse of transition across the enterprise.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-6 py-4 rounded-2xl flex flex-col gap-1 min-w-[140px]">
            <span className="text-on-surface-variant text-xs font-bold uppercase tracking-wider font-label">Active</span>
            <span className="text-3xl font-black text-primary font-headline">24</span>
          </div>
          <div className="bg-surface-container-low px-6 py-4 rounded-2xl flex flex-col gap-1 min-w-[140px]">
            <span className="text-on-surface-variant text-xs font-bold uppercase tracking-wider font-label">Pending</span>
            <span className="text-3xl font-black text-error font-headline">08</span>
          </div>
        </div>
      </section>

      {/* Handoff List & Details (Bento Layout) */}
      <div className="grid grid-cols-12 gap-8">

        {/* Main Handoff List */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex flex-wrap gap-4">
              <button className="px-4 py-1.5 bg-primary text-white rounded-full text-xs font-bold">All Leads</button>
              <button className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant rounded-full text-xs font-bold hover:bg-surface-container-highest transition-colors">Internal</button>
              <button className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant rounded-full text-xs font-bold hover:bg-surface-container-highest transition-colors">Externally Managed</button>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-high/50">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.1em] text-on-surface-variant font-label">Lead Identity</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.1em] text-on-surface-variant font-label">Destination</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.1em] text-on-surface-variant font-label">Status</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.1em] text-on-surface-variant font-label">Wait Time</th>
                    <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-[0.1em] text-on-surface-variant font-label">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">

                  {/* Row 1 */}
                  <tr className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary font-bold">JD</div>
                        <div>
                          <p className="font-bold text-on-surface leading-tight">Jordan Davenport</p>
                          <p className="text-xs text-on-surface-variant/70">Enterprise Core • Internal</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-primary" data-icon="rocket_launch">rocket_launch</span>
                        <span className="text-sm font-semibold">Sales Team A</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-[10px] font-black uppercase tracking-wider">Confirmed</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                          <div className="w-full h-full bg-on-tertiary-container"></div>
                        </div>
                        <span className="text-[10px] font-bold text-on-surface-variant">2.4h</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors" data-icon="more_vert">more_vert</button>
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr className="bg-surface-container-lowest/40 hover:bg-surface-container-lowest transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary font-bold">MS</div>
                        <div>
                          <p className="font-bold text-on-surface leading-tight">Morgan Sterling</p>
                          <p className="text-xs text-on-surface-variant/70">Cloud Solutions • Externally Managed</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-secondary" data-icon="support_agent">support_agent</span>
                        <span className="text-sm font-semibold">Customer Success</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-[10px] font-black uppercase tracking-wider">Handed Off</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                          <div className="w-1/2 h-full bg-primary"></div>
                        </div>
                        <span className="text-[10px] font-bold text-on-surface-variant">14m</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors" data-icon="more_vert">more_vert</button>
                    </td>
                  </tr>

                  {/* Row 3 */}
                  <tr className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-error-container flex items-center justify-center text-error font-bold">AL</div>
                        <div>
                          <p className="font-bold text-on-surface leading-tight">Alex Lowery</p>
                          <p className="text-xs text-on-surface-variant/70">API Integration • Internal</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-primary" data-icon="terminal">terminal</span>
                        <span className="text-sm font-semibold">Tech Implementation</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="px-3 py-1 bg-error-container text-error rounded-full text-[10px] font-black uppercase tracking-wider">Pending</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                          <div className="w-1/4 h-full bg-error"></div>
                        </div>
                        <span className="text-[10px] font-bold text-error">Critical</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors" data-icon="more_vert">more_vert</button>
                    </td>
                  </tr>

                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Feedback & Detail Panel */}
        <div className="col-span-12 lg:col-span-4 space-y-8">

          {/* Selected Lead Context */}
          <div className="bg-primary text-white p-8 rounded-[2.5rem] relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="relative z-10">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 font-label">Active Tracking</span>
              <h3 className="text-2xl font-bold mt-2 font-headline">Alex Lowery</h3>
              <p className="text-white/70 text-sm mt-1">Tech Implementation Handoff</p>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase opacity-60 font-bold font-label">Elapsed Time</span>
                  <span className="text-xl font-black font-headline">04:12:45</span>
                </div>
                <div className="w-12 h-12 rounded-full border-4 border-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined" data-icon="history">history</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Loop */}
          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-sm space-y-6 border border-outline-variant/10">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-primary font-headline">Feedback Loop</h4>
              <span className="material-symbols-outlined text-on-tertiary-container" data-icon="forum">forum</span>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-surface-container-low rounded-2xl">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0xbtgRPXJVdVOW09O8orD0xzNi_HwmQiCbq9fSsU9aC6c_KClZv2GvDV6QNtZL5B54JS6gSBaQpicQ0sbDOXE0CkAvXyvfFp6PlyKjmkG4vj61iUvUww0SQgg2NeF7EvAPBh4RN9-59QCyTkwC9hZe4TezPFl0r8txuh46kLgv25ji72mcEZdhmU89Yml5iu544S7pbj0qwDX0dFvQO2SgNBHrNH-mCieQPPavNQyBQGqoXdNkUncZhYtKeuXG6WrZoexbn-8BcSq"
                  alt="Sarah Chen"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-lg object-cover"
                  unoptimized
                />
                <div>
                  <p className="text-xs font-black text-primary">Sarah Chen <span className="text-on-surface-variant font-medium opacity-60">• Sales</span></p>
                  <p className="text-sm mt-1 text-on-surface-variant leading-relaxed">&quot;Lead profile is excellent. Ready for the discovery call scheduled for tomorrow.&quot;</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 bg-surface-container-low rounded-2xl">
                <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary" data-icon="engineering">engineering</span>
                </div>
                <div>
                  <p className="text-xs font-black text-primary">Marcus V. <span className="text-on-surface-variant font-medium opacity-60">• Tech</span></p>
                  <p className="text-sm mt-1 text-on-surface-variant leading-relaxed text-error font-medium">&quot;Missing integration requirement docs. Please upload to the portal.&quot;</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="relative">
                <textarea
                  className="w-full bg-surface-container-low border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/20 resize-none outline-none"
                  placeholder="Write a note to the receiving team..."
                  rows={2}
                ></textarea>
                <button className="absolute bottom-3 right-3 p-2 bg-primary text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-sm" data-icon="send">send</span>
                </button>
              </div>
            </div>
          </div>

          {/* Transition Health (Asymmetric Card) */}
          <div className="bg-surface-container-low p-8 rounded-[2.5rem] space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-primary font-headline">Efficiency Index</h4>
              <span className="text-primary font-black text-2xl font-headline">98%</span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold text-on-surface-variant uppercase font-label">
                <span>Avg Response</span>
                <span>18.5 Min</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="w-[85%] h-full bg-gradient-to-r from-primary to-primary-container"></div>
              </div>
              <p className="text-[10px] text-on-surface-variant leading-relaxed">
                Your handoff clarity is 12% higher than the regional average. This significantly reduces lead churn.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
