export default function LeadsPage() {
  const leads = [
    {
      id: 1,
      name: "Elena Rodriguez",
      portfolio: "Real Estate Portfolio",
      email: "elena.r@globalcorp.com",
      phone: "+1 (555) 902-1244",
      source: "Web Form",
      sourceIcon: "language",
      status: "Qualified",
      statusClass: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
      priority: "High",
      priorityClass: "bg-error-container text-on-error-container",
      priorityIcon: "priority_high",
      updatedAt: "2 mins ago",
      updatedBy: "Alex M.",
      initials: "ER",
      initialsClass: "bg-primary-fixed text-on-primary-fixed",
    },
    {
      id: 2,
      name: "James Thorne",
      portfolio: "Logistics Solutions",
      email: "j.thorne@logistx.io",
      phone: "+1 (555) 231-9980",
      source: "LinkedIn",
      sourceIcon: "hub",
      status: "Contacted",
      statusClass: "bg-primary-fixed text-on-primary-fixed-variant",
      priority: "Medium",
      priorityClass: "bg-secondary-container text-on-secondary-container",
      updatedAt: "45 mins ago",
      updatedBy: "System Autom.",
      initials: "JT",
      initialsClass: "bg-secondary-fixed text-on-secondary-fixed",
    },
    {
      id: 3,
      name: "Sarah Kinsley",
      portfolio: "Independent Consultant",
      email: "sarahk@consulting.com",
      phone: "+1 (555) 776-3200",
      source: "Newsletter",
      sourceIcon: "campaign",
      status: "New",
      statusClass: "bg-surface-container-high text-on-surface-variant",
      priority: "Low",
      priorityClass: "bg-surface-container text-on-surface-variant",
      updatedAt: "2 hours ago",
      updatedBy: "Sarah K.",
      initials: "SK",
      initialsClass: "bg-surface-container-highest text-on-surface",
    },
    {
      id: 4,
      name: "Marcus Kane",
      portfolio: "TechVentures Inc",
      email: "m.kane@techv.com",
      phone: "+1 (555) 123-4567",
      source: "Referral",
      sourceIcon: "group",
      status: "Scheduled",
      statusClass: "bg-[#d6e3ff] text-primary",
      priority: "High",
      priorityClass: "bg-error-container text-on-error-container",
      priorityIcon: "priority_high",
      updatedAt: "Yesterday",
      updatedBy: "Alex M.",
      initials: "MK",
      initialsClass: "bg-tertiary-container text-white",
    },
  ];

  return (
    <div className="p-8">
      {/* Header Section */}
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">Lead Pipeline</h2>
        <p className="text-on-surface-variant font-body">Manage and orchestrate your active lead flow with precision.</p>
      </div>

      {/* Filter Bar */}
      <section className="mb-8 p-6 bg-surface-container-low rounded-xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Status</label>
            <select className="bg-surface-container-lowest border-none rounded-lg text-sm px-4 py-2 ring-1 ring-black/5 focus:ring-primary/20 min-w-[140px] outline-none cursor-pointer">
              <option>All Statuses</option>
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Priority</label>
            <select className="bg-surface-container-lowest border-none rounded-lg text-sm px-4 py-2 ring-1 ring-black/5 focus:ring-primary/20 min-w-[140px] outline-none cursor-pointer">
              <option>All Priorities</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Date Range</label>
            <div className="relative">
              <input
                type="text"
                defaultValue="Last 30 Days"
                className="bg-surface-container-lowest border-none rounded-lg text-sm px-10 py-2 ring-1 ring-black/5 focus:ring-primary/20 outline-none w-full max-w-[200px]"
              />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" data-icon="calendar_today">calendar_today</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end">
          <button className="flex items-center gap-2 px-4 py-2 text-on-surface-variant bg-surface-container-high rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">
            <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
            Advanced Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-primary font-bold text-sm hover:underline">
            Reset
          </button>
        </div>
      </section>

      {/* Bulk Actions & Table Shell */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
        <div className="p-4 bg-surface-container-low/50 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-xs font-semibold text-on-surface-variant">24 leads selected</span>
            <div className="hidden sm:block h-4 w-px bg-outline-variant/30"></div>
            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-[16px]" data-icon="assignment_ind">assignment_ind</span>
              Assign
            </button>
            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-[16px]" data-icon="sell">sell</span>
              Tag
            </button>
            <button className="text-xs font-bold text-error flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-[16px]" data-icon="delete">delete</span>
              Delete
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined text-slate-400" data-icon="download">download</span>
            </button>
            <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined text-slate-400" data-icon="print">print</span>
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low border-y border-outline-variant/10">
                <th className="px-6 py-4 w-10">
                  <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Lead Name</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Contact Info</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Source</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Priority</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Last Updated</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-surface-container-low/30 transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${lead.initialsClass} flex items-center justify-center font-bold text-xs`}>
                        {lead.initials}
                      </div>
                      <div>
                        <div className="font-bold text-on-surface">{lead.name}</div>
                        <div className="text-[11px] text-on-surface-variant">{lead.portfolio}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-on-surface">{lead.email}</div>
                    <div className="text-xs text-on-surface-variant">{lead.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm" data-icon={lead.sourceIcon}>{lead.sourceIcon}</span>
                      {lead.source}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${lead.statusClass}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className={`inline-flex items-center px-2 py-1 rounded ${lead.priorityClass} text-[10px] font-black uppercase tracking-tighter`}>
                      {lead.priorityIcon && (
                        <span className="material-symbols-outlined text-[12px] mr-1" data-icon={lead.priorityIcon}>{lead.priorityIcon}</span>
                      )}
                      {lead.priority}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-on-surface">{lead.updatedAt}</div>
                    <div className="text-[10px] text-on-surface-variant">{lead.updatedBy}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-surface-container-high rounded-full transition-all">
                      <span className="material-symbols-outlined text-slate-400" data-icon="more_vert">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Control */}
        <div className="px-6 py-5 bg-surface-container-low/30 border-t border-outline-variant/10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-on-surface-variant font-medium">
            Showing <span className="text-on-surface font-bold">1-10</span> of <span className="text-on-surface font-bold">142</span> leads
          </div>
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-slate-400">
              <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-sm shadow-sm scale-95">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-medium text-sm">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-medium text-sm">3</button>
            <span className="px-2 text-slate-400">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-medium text-sm">15</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-slate-400">
              <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Utility Footer / Status Legend */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-surface-container-low rounded-xl">
          <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-4">Pipeline Health</h4>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Active Conversions</span>
            <span className="text-sm font-bold text-primary">68%</span>
          </div>
          <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary-fixed-dim w-[68%]"></div>
          </div>
        </div>

        <div className="p-6 bg-surface-container-low rounded-xl">
          <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-4">Quick Stats</h4>
          <div className="flex gap-4">
            <div>
              <div className="text-xl font-bold text-primary">12</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase">New Leads</div>
            </div>
            <div className="w-px h-8 bg-outline-variant self-center opacity-30"></div>
            <div>
              <div className="text-xl font-bold text-primary">04</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase">Urgent</div>
            </div>
            <div className="w-px h-8 bg-outline-variant self-center opacity-30"></div>
            <div>
              <div className="text-xl font-bold text-primary">22</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase">Meetings</div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-primary-container text-white rounded-xl relative overflow-hidden group cursor-pointer">
          <div className="relative z-10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-on-primary-container mb-2">Next Handoff</h4>
            <div className="text-lg font-bold">Marketing → Sales Sync</div>
            <div className="text-xs text-on-primary-container mt-1">Starting in 14 minutes</div>
          </div>
          <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-7xl text-white/5 transition-transform group-hover:scale-110" data-icon="sync_alt">sync_alt</span>
        </div>
      </div>
    </div>
  );
}
