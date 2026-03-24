export default function OverviewPage() {
  return (
    <div className="p-8">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-primary tracking-tight mb-2 font-headline">Operational Overview</h1>
        <p className="text-slate-500 font-body">
          Welcome back. You have <span className="text-primary font-bold">5 critical follow-ups</span> requiring immediate attention.
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-fixed rounded-lg text-primary">
              <span className="material-symbols-outlined" data-icon="group">group</span>
            </div>
            <span className="text-[10px] font-bold text-tertiary px-2 py-1 bg-tertiary-fixed rounded-full">+12%</span>
          </div>
          <div className="text-3xl font-black text-primary mb-1">142</div>
          <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">Total Leads</div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-fixed rounded-lg text-secondary">
              <span className="material-symbols-outlined" data-icon="moving">moving</span>
            </div>
            <span className="text-[10px] font-bold text-primary-container px-2 py-1 bg-primary-fixed rounded-full">Optimal</span>
          </div>
          <div className="text-3xl font-black text-primary mb-1">68%</div>
          <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">Conversion Rate</div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-surface-container-high rounded-lg text-on-surface-variant">
              <span className="material-symbols-outlined" data-icon="pending_actions">pending_actions</span>
            </div>
          </div>
          <div className="text-3xl font-black text-primary mb-1">12</div>
          <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">Pending Tasks</div>
        </div>

        <div className="bg-error-container/30 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-error/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-error rounded-lg text-white">
              <span className="material-symbols-outlined" data-icon="priority_high">priority_high</span>
            </div>
            <span className="text-[10px] font-bold text-error px-2 py-1 bg-white rounded-full">Urgent</span>
          </div>
          <div className="text-3xl font-black text-error mb-1">5</div>
          <div className="text-xs font-medium text-error/60 uppercase tracking-widest">Overdue Follow-ups</div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Lead Activity & Triage */}
        <div className="lg:col-span-8 space-y-8">
          {/* Quick Triage Widget */}
          <section className="bg-surface-container-low p-1 rounded-2xl">
            <div className="bg-surface-container-lowest rounded-[calc(1rem-2px)] p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-fixed-dim" data-icon="bolt">bolt</span>
                  Quick Triage
                </h3>
                <button className="text-xs font-bold text-primary-container hover:underline">View Queue</button>
              </div>
              <div className="space-y-4">
                {[
                  { initials: 'EM', name: 'Elena Martinez', inquiry: 'Corporate Consultation', color: 'bg-primary-fixed', text: 'text-primary' },
                  { initials: 'JS', name: 'James Sterling', inquiry: 'Individual Onboarding', color: 'bg-secondary-fixed', text: 'text-secondary' },
                  { initials: 'AW', name: 'Avery Woods', inquiry: 'System Integration', color: 'bg-tertiary-fixed', text: 'text-tertiary' }
                ].map((lead, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-full ${lead.color} flex items-center justify-center ${lead.text} font-bold`}>
                        {lead.initials}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-primary">{lead.name}</div>
                        <div className="text-[10px] text-slate-500 font-medium">Inquiry: {lead.inquiry}</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-white text-primary text-xs font-bold rounded-lg shadow-sm border border-outline-variant/20 group-hover:bg-primary group-hover:text-white transition-all">
                      Triage
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Recent Lead Activity Feed */}
          <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-primary">Recent Lead Activity</h3>
              <button className="p-2 hover:bg-surface-container rounded-full transition-all">
                <span className="material-symbols-outlined text-slate-400" data-icon="more_horiz">more_horiz</span>
              </button>
            </div>

            <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-surface-container-high">
              <div className="relative pl-12">
                <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-white border-4 border-surface shadow-sm flex items-center justify-center z-10">
                  <span className="material-symbols-outlined text-sm text-tertiary" data-icon="check_circle" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="text-sm font-bold text-primary">Sarah Chen</span>
                    <span className="text-sm text-slate-500"> was moved to </span>
                    <span className="text-xs font-bold px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full">Qualified</span>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">24m ago</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Lead demonstrated high intent during discovery call. Budget confirmed.</p>
              </div>

              <div className="relative pl-12">
                <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-white border-4 border-surface shadow-sm flex items-center justify-center z-10">
                  <span className="material-symbols-outlined text-sm text-primary" data-icon="mail" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="text-sm font-bold text-primary">Mark Thompson</span>
                    <span className="text-sm text-slate-500"> sent a new message</span>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">1h ago</span>
                </div>
                <div className="mt-2 p-3 bg-surface-container-low rounded-lg italic text-xs text-slate-600 border-l-2 border-primary-container">
                  &quot;Could we push the demo to Thursday afternoon? Looking forward...&quot;
                </div>
              </div>

              <div className="relative pl-12">
                <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-white border-4 border-surface shadow-sm flex items-center justify-center z-10">
                  <span className="material-symbols-outlined text-sm text-secondary" data-icon="person_add" style={{ fontVariationSettings: "'FILL' 1" }}>person_add</span>
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="text-sm font-bold text-primary">New Lead Created:</span>
                    <span className="text-sm text-slate-500"> Riley Vance</span>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">3h ago</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Source: LinkedIn Marketing Campaign (Spring_24)</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Task Summary & Analytics */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold text-primary mb-6">Task Distribution</h3>
            <div className="flex flex-col items-center justify-center py-4">
              <div className="w-full space-y-6">
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    <span>Completed</span>
                    <span>48%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary-fixed-dim" style={{ width: '48%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    <span>In Progress</span>
                    <span>32%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container" style={{ width: '32%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    <span>Pending</span>
                    <span>20%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-secondary-fixed-dim" style={{ width: '20%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-outline-variant/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Total Tasks Active</span>
                <span className="font-bold text-primary">84</span>
              </div>
            </div>
          </section>

          <section className="bg-primary p-8 rounded-2xl text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 h-32 w-32 bg-primary-container rounded-full opacity-50 blur-2xl group-hover:scale-125 transition-transform"></div>
            <h4 className="text-lg font-bold mb-2 relative z-10">Need Assistance?</h4>
            <p className="text-xs text-white/70 mb-6 leading-relaxed relative z-10">
              Our specialists are available 24/7 to help you optimize your intake pipeline.
            </p>
            <button className="w-full py-3 bg-white text-primary text-xs font-black rounded-xl hover:bg-primary-fixed transition-all relative z-10">
              Chat with Support
            </button>
          </section>

          <section className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/5">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Intake Shortcuts</h4>
            <ul className="space-y-3">
              {[
                { label: 'Weekly Report', icon: 'summarize' },
                { label: 'Funnel Analytics', icon: 'analytics' },
                { label: 'Team Invitations', icon: 'group_add' }
              ].map((link, i) => (
                <li key={i}>
                  <a href="#" className="flex items-center gap-3 text-sm text-primary font-medium hover:translate-x-1 transition-transform">
                    <span className="material-symbols-outlined text-primary" data-icon={link.icon}>{link.icon}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
