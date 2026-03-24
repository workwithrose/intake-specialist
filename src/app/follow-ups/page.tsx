export default function FollowUpsPage() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-primary tracking-tight font-headline">Follow-up Engine</h2>
          <p className="text-on-surface-variant mt-1">Re-engaging stalled leads through intelligent orchestration.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center bg-surface-container-low px-4 py-2 rounded-xl">
            <span className="text-sm font-medium text-on-surface-variant">Retention Rate: </span>
            <span className="ml-2 text-primary font-bold">84.2%</span>
            <span className="material-symbols-outlined text-tertiary ml-1 text-sm">trending_up</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">

        {/* Urgent Overdue Section */}
        <section className="col-span-12 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold text-xl flex items-center gap-2 text-primary font-headline">
              <span className="material-symbols-outlined text-error">priority_high</span>
              Overdue Re-engagement
            </h3>
            <button className="text-sm font-semibold text-primary hover:underline">View All (14)</button>
          </div>

          <div className="space-y-3">
            {/* Overdue Card 1 */}
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border-l-4 border-error flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:translate-x-1">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center shrink-0">
                  <span className="text-on-error-container font-bold">JD</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Jonathan Davila</h4>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="text-xs px-2 py-0.5 bg-error text-white rounded-full font-bold">OVERDUE 2D</span>
                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">history</span>
                      Last touch: Call (No Answer)
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:ml-auto">
                <button className="p-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-white text-primary transition-all group" title="Call Now">
                  <span className="material-symbols-outlined">call</span>
                </button>
                <button className="p-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-white text-primary transition-all" title="Send Email">
                  <span className="material-symbols-outlined">mail</span>
                </button>
                <button className="p-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-white text-primary transition-all" title="Send SMS">
                  <span className="material-symbols-outlined">chat_bubble</span>
                </button>
                <button className="ml-2 px-4 py-2 bg-primary-container text-white text-sm font-bold rounded-lg shadow-md hover:brightness-110">
                  Take Action
                </button>
              </div>
            </div>

            {/* Overdue Card 2 */}
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border-l-4 border-error flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:translate-x-1">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center shrink-0">
                  <span className="text-on-error-container font-bold">ES</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Elena Soros</h4>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="text-xs px-2 py-0.5 bg-error text-white rounded-full font-bold">OVERDUE 5H</span>
                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">mail_lock</span>
                      Last touch: Email Sequence B
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:ml-auto">
                <button className="p-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-white text-primary transition-all" title="Call Now">
                  <span className="material-symbols-outlined">call</span>
                </button>
                <button className="p-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-white text-primary transition-all" title="Send Email">
                  <span className="material-symbols-outlined">mail</span>
                </button>
                <button className="p-2 rounded-lg bg-surface-container-low hover:bg-primary hover:text-white text-primary transition-all" title="Send SMS">
                  <span className="material-symbols-outlined">chat_bubble</span>
                </button>
                <button className="ml-2 px-4 py-2 bg-primary-container text-white text-sm font-bold rounded-lg shadow-md hover:brightness-110">
                  Take Action
                </button>
              </div>
            </div>
          </div>

          {/* Automated Reminders Panel */}
          <div className="mt-8">
            <h3 className="font-bold text-xl flex items-center gap-2 text-primary px-2 mb-4 font-headline">
              <span className="material-symbols-outlined">auto_mode</span>
              Automated Touches
            </h3>

            <div className="bg-surface-container-low rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-separate border-spacing-0">
                  <thead>
                    <tr className="text-on-surface-variant">
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider font-label">Lead</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider font-label">Scheduled Touch</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider font-label">Timing</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-right font-label">Control</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-surface-container-lowest hover:bg-surface-container-high transition-colors">
                      <td className="px-6 py-4 border-t border-surface-container">
                        <div className="font-semibold">Marcus Webb</div>
                        <div className="text-xs text-on-surface-variant">m.webb@enterprise.co</div>
                      </td>
                      <td className="px-6 py-4 border-t border-surface-container">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-primary">mail</span>
                          <span className="text-sm">&quot;Nurture Phase 2&quot; Email</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 border-t border-surface-container">
                        <span className="text-sm font-medium">Today, 2:00 PM</span>
                      </td>
                      <td className="px-6 py-4 border-t border-surface-container text-right">
                        <div className="flex justify-end gap-2">
                          <button className="text-xs font-bold text-primary px-3 py-1.5 hover:bg-primary/10 rounded-lg transition-colors">Edit</button>
                          <button className="text-xs font-bold text-error px-3 py-1.5 hover:bg-error/10 rounded-lg transition-colors">Pause</button>
                        </div>
                      </td>
                    </tr>

                    <tr className="bg-surface hover:bg-surface-container-high transition-colors">
                      <td className="px-6 py-4 border-t border-surface-container">
                        <div className="font-semibold">Sarah Jenkins</div>
                        <div className="text-xs text-on-surface-variant">sarah.j@outlook.com</div>
                      </td>
                      <td className="px-6 py-4 border-t border-surface-container">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-primary">chat_bubble</span>
                          <span className="text-sm">Follow-up SMS</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 border-t border-surface-container">
                        <span className="text-sm font-medium">Tomorrow, 9:15 AM</span>
                      </td>
                      <td className="px-6 py-4 border-t border-surface-container text-right">
                        <div className="flex justify-end gap-2">
                          <button className="text-xs font-bold text-primary px-3 py-1.5 hover:bg-primary/10 rounded-lg transition-colors">Edit</button>
                          <button className="text-xs font-bold text-error px-3 py-1.5 hover:bg-error/10 rounded-lg transition-colors">Pause</button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar Alerts & Analytics */}
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          {/* Alert Center */}
          <div className="bg-primary p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 scale-150">
              <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>notifications</span>
            </div>

            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 relative z-10 font-headline">
              Alert Center
              <span className="bg-error text-white text-[10px] px-2 py-0.5 rounded-full">3 NEW</span>
            </h3>

            <div className="space-y-4 relative z-10">
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-primary-fixed">INACTIVE LEAD</span>
                  <span className="text-[10px] text-white/60">12m ago</span>
                </div>
                <p className="text-sm leading-tight text-white/90">David Miller hasn&apos;t opened the &quot;Pricing Guide&quot; in 48 hours.</p>
              </div>

              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-tertiary-fixed">NEW ARRIVAL</span>
                  <span className="text-[10px] text-white/60">1h ago</span>
                </div>
                <p className="text-sm leading-tight text-white/90">New lead &quot;Vertex Solutions&quot; assigned to your queue.</p>
              </div>

              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-error-container">HIGH INTENT</span>
                  <span className="text-[10px] text-white/60">3h ago</span>
                </div>
                <p className="text-sm leading-tight text-white/90">Lisa Ray clicked &quot;Schedule Demo&quot; but didn&apos;t book.</p>
              </div>
            </div>

            <button className="w-full mt-4 py-2 border border-white/20 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors relative z-10">
              Clear All
            </button>
          </div>

          {/* Progress Visualization */}
          <div className="bg-surface-container-low p-6 rounded-3xl">
            <h3 className="font-bold text-primary mb-6 font-headline">Weekly Engagement</h3>

            <div className="flex items-end gap-3 h-32 mb-4">
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[40%]"></div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[65%]"></div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[50%]"></div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[85%]"></div>
              <div className="flex-1 bg-primary rounded-t-lg h-[100%] relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">84</div>
              </div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[30%]"></div>
              <div className="flex-1 bg-primary/20 rounded-t-lg h-[20%]"></div>
            </div>

            <div className="flex justify-between text-[10px] font-bold text-outline uppercase tracking-wider font-label">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span className="text-primary">Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest p-3 rounded-2xl shadow-sm">
                <div className="text-[10px] text-outline font-bold uppercase tracking-tighter font-label">Avg Response</div>
                <div className="text-xl font-bold text-primary mt-1">4.2h</div>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-2xl shadow-sm">
                <div className="text-[10px] text-outline font-bold uppercase tracking-tighter font-label">Success Rate</div>
                <div className="text-xl font-bold text-primary mt-1">12%</div>
              </div>
            </div>
          </div>

          {/* Quick Re-engagement Card (Glassmorphism) */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-white/50 shadow-2xl relative">
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-tertiary-fixed rounded-full flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-on-tertiary-fixed">bolt</span>
            </div>
            <h4 className="font-bold text-primary mb-2 font-headline">Smart Re-engage</h4>
            <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
              System suggests contacting <strong className="text-on-surface">3 dormant leads</strong> with high matching profiles.
            </p>
            <button className="w-full py-3 bg-gradient-to-r from-primary to-primary-container text-white rounded-xl font-bold text-sm shadow-xl hover:brightness-110 transition-all">
              Start Smart Call Sequence
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}
