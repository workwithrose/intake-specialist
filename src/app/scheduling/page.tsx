export default function SchedulingPage() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8">
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-primary tracking-tight leading-none mb-2 font-headline">Scheduling Module</h1>
          <p className="text-on-surface-variant font-medium">Manage and optimize intake appointments for maximum conversion.</p>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-low p-1.5 rounded-full">
          <button className="px-6 py-2 rounded-full bg-surface-container-lowest text-primary font-bold shadow-sm transition-all text-sm">Weekly View</button>
          <button className="px-6 py-2 rounded-full text-on-surface-variant hover:text-primary font-medium transition-all text-sm">Daily View</button>
        </div>
      </header>

      {/* Asymmetric Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left Column: Calendar Main */}
        <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-3xl p-6 shadow-xl shadow-primary/5">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-primary font-headline">October 2023</h2>
              <div className="flex items-center gap-1 bg-surface-container-low rounded-lg p-1">
                <button className="material-symbols-outlined p-1 hover:bg-surface-container-highest rounded transition-all text-sm" data-icon="chevron_left">chevron_left</button>
                <button className="material-symbols-outlined p-1 hover:bg-surface-container-highest rounded transition-all text-sm" data-icon="chevron_right">chevron_right</button>
              </div>
              <button className="text-sm font-semibold text-primary/60 hover:text-primary transition-colors underline underline-offset-4 decoration-primary/20">Today</button>
            </div>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> 12 Slots Open
              </span>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 border-t border-outline-variant/10">
            {/* Days Heading */}
            <div className="grid grid-cols-7 col-span-7 border-b border-outline-variant/20">
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase">Mon 16</div>
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase">Tue 17</div>
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase text-primary bg-primary/5">Wed 18</div>
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase">Thu 19</div>
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase">Fri 20</div>
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase">Sat 21</div>
              <div className="py-4 text-center text-xs font-bold text-on-surface-variant tracking-widest uppercase">Sun 22</div>
            </div>

            {/* Time Slots & Content */}
            <div className="col-span-7 grid grid-cols-7 h-[600px] overflow-y-auto custom-scrollbar bg-[linear-gradient(to_right,rgba(196,198,207,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(196,198,207,0.1)_1px,transparent_1px)] bg-[size:14.28%_60px]">

              {/* Mon 9:00 - Scheduled */}
              <div className="relative group cursor-pointer" style={{ gridColumn: 1, gridRow: 2 }}>
                <div className="absolute inset-1 p-3 rounded-xl bg-primary-container/10 border-l-4 border-primary shadow-sm hover:shadow-md transition-all">
                  <p className="text-[10px] font-bold text-primary mb-1">09:00 AM</p>
                  <p className="text-xs font-extrabold text-primary truncate">Jonathan Harker</p>
                  <p className="text-[9px] text-on-primary-container font-medium">Initial Intake</p>
                </div>
              </div>

              {/* Tue 10:30 - Rescheduled */}
              <div className="relative group cursor-pointer" style={{ gridColumn: 2, gridRow: 3 }}>
                <div className="absolute inset-1 p-3 rounded-xl bg-secondary-container/20 border-l-4 border-secondary shadow-sm hover:shadow-md transition-all">
                  <p className="text-[10px] font-bold text-secondary mb-1">10:30 AM</p>
                  <p className="text-xs font-extrabold text-secondary truncate">Mina Murray</p>
                  <span className="inline-block px-1.5 py-0.5 rounded-full bg-secondary-fixed text-[8px] font-black uppercase mt-1">Rescheduled</span>
                </div>
              </div>

              {/* Wed 13:00 (Today Active) - Completed */}
              <div className="relative group cursor-pointer" style={{ gridColumn: 3, gridRow: 5 }}>
                <div className="absolute inset-1 p-3 rounded-xl bg-tertiary-fixed/30 border-l-4 border-on-tertiary-container shadow-sm hover:shadow-md transition-all">
                  <p className="text-[10px] font-bold text-on-tertiary-fixed-variant mb-1">01:00 PM</p>
                  <p className="text-xs font-extrabold text-on-tertiary-fixed-variant truncate">Arthur Holmwood</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="text-[9px] font-bold">Completed</span>
                  </div>
                </div>
              </div>

              {/* Wed 15:30 (Today) - No Show */}
              <div className="relative group cursor-pointer" style={{ gridColumn: 3, gridRow: 7 }}>
                <div className="absolute inset-1 p-3 rounded-xl bg-error-container/20 border-l-4 border-error shadow-sm hover:shadow-md transition-all">
                  <p className="text-[10px] font-bold text-error mb-1">03:30 PM</p>
                  <p className="text-xs font-extrabold text-error truncate">Quincey Morris</p>
                  <p className="text-[9px] font-black uppercase mt-1">No-Show</p>
                </div>
              </div>

              {/* Thu 11:00 - High Contrast Busy */}
              <div className="relative" style={{ gridColumn: 4, gridRow: '4 / span 2' }}>
                <div className="absolute inset-1 rounded-xl bg-primary/5 flex items-center justify-center border-2 border-dashed border-outline-variant/30 overflow-hidden">
                  <p className="text-[10px] font-black text-on-surface-variant/40 tracking-widest uppercase -rotate-90 origin-center whitespace-nowrap">Unavailable</p>
                </div>
              </div>

              {/* Clickable empty slots (Visual cue) */}
              <div className="col-span-7 h-full w-full opacity-0 hover:opacity-100 transition-opacity">
                <div className="w-full h-full pointer-events-none bg-primary/5 cursor-crosshair"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Contextual Actions & Lists */}
        <aside className="col-span-12 lg:col-span-4 space-y-8">
          {/* Appointment Management Card */}
          <div className="bg-primary text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3 font-headline">
                <span className="material-symbols-outlined text-tertiary-fixed" data-icon="add_circle">add_circle</span>
                New Appointment
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold text-primary-fixed-dim uppercase tracking-widest mb-1.5 font-label">Lookup Lead</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search by name or case #"
                      className="w-full bg-white/10 border-none rounded-xl py-3 pl-4 pr-10 text-sm focus:ring-2 focus:ring-tertiary-fixed/30 text-white placeholder:text-white/30 outline-none"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/50">person_search</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-primary-fixed-dim uppercase tracking-widest mb-1.5 font-label">Date</label>
                    <div className="bg-white/10 rounded-xl py-3 px-4 text-sm font-medium">Oct 24, 2023</div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-primary-fixed-dim uppercase tracking-widest mb-1.5 font-label">Time Slot</label>
                    <div className="bg-white/10 rounded-xl py-3 px-4 text-sm font-medium">11:30 AM</div>
                  </div>
                </div>

                <button className="w-full py-4 bg-tertiary-fixed text-on-tertiary-fixed font-black rounded-2xl shadow-lg shadow-black/20 hover:scale-[1.02] active:scale-95 transition-all mt-4">
                  SCHEDULE INTAKE
                </button>
              </div>
            </div>
          </div>

          {/* Quick List: Today's Priorities */}
          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-primary font-headline">Today&apos;s Queue</h3>
              <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded">4 Total</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-2xl group hover:shadow-md transition-all cursor-pointer">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-primary text-white shrink-0">
                  <span className="text-xs font-black">1:00</span>
                  <span className="text-[8px] font-bold uppercase opacity-70">PM</span>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold text-on-surface truncate">Arthur Holmwood</p>
                  <p className="text-[10px] text-on-surface-variant font-medium">Case: #VA-20394</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-on-tertiary-container shadow-[0_0_8px_rgba(60,175,162,0.6)]"></div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-2xl group hover:shadow-md transition-all cursor-pointer">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-surface-container-highest text-primary shrink-0">
                  <span className="text-xs font-black">3:30</span>
                  <span className="text-[8px] font-bold uppercase opacity-70">PM</span>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold text-on-surface truncate">Quincey Morris</p>
                  <p className="text-[10px] text-on-surface-variant font-medium">Case: #VA-20399</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-error"></div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-2xl group hover:shadow-md transition-all cursor-pointer">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-surface-container-highest text-primary shrink-0">
                  <span className="text-xs font-black">4:15</span>
                  <span className="text-[8px] font-bold uppercase opacity-70">PM</span>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold text-on-surface truncate">Renfield Lloyd</p>
                  <p className="text-[10px] text-on-surface-variant font-medium">Case: #VA-20412</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-primary-fixed-dim"></div>
              </div>
            </div>

            <button className="w-full mt-6 py-3 border-2 border-dashed border-outline-variant/30 rounded-2xl text-xs font-bold text-on-surface-variant hover:bg-surface-container-high transition-all">
              View All Appointments
            </button>
          </div>

          {/* Legend / Status Key */}
          <div className="px-2">
            <h4 className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-4 font-label">Status Legend</h4>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span className="text-xs font-medium text-on-surface-variant">Scheduled</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-secondary"></span>
                <span className="text-xs font-medium text-on-surface-variant">Rescheduled</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-error"></span>
                <span className="text-xs font-medium text-on-surface-variant">No-Show</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-on-tertiary-container"></span>
                <span className="text-xs font-medium text-on-surface-variant">Completed</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
