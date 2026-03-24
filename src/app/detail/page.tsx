import Link from 'next/link';

export default function DetailPage() {
  return (
    <div className="p-8">
      {/* Editorial Header Section */}
      <section className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold tracking-wider uppercase rounded-full">Qualified</span>
            <span className="px-3 py-1 bg-error-container text-on-error-container text-[10px] font-bold tracking-wider uppercase rounded-full">High Priority</span>
          </div>
          <h2 className="text-4xl font-extrabold text-primary tracking-tight font-headline">Eleanor Sterling</h2>
          <p className="text-on-surface-variant font-medium mt-1">Lead ID: #INT-28491 • Created Oct 12, 2023</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high text-on-surface-variant font-semibold text-sm rounded-xl hover:brightness-95 transition-all">
            <span className="material-symbols-outlined text-lg" data-icon="history">history</span>
            Log Contact
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high text-on-surface-variant font-semibold text-sm rounded-xl hover:brightness-95 transition-all">
            <span className="material-symbols-outlined text-lg" data-icon="calendar_today">calendar_today</span>
            Schedule
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white font-bold text-sm rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-lg" data-icon="verified">verified</span>
            Qualify Lead
          </button>
        </div>
      </section>

      {/* Asymmetric Detail Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Col: Identity & Notes (3/12) */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
          <div className="bg-surface-container-low p-6 rounded-2xl">
            <h3 className="text-xs font-bold text-outline uppercase tracking-widest mb-6 font-label">Contact Intelligence</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-surface-container-lowest rounded-lg shadow-sm">
                  <span className="material-symbols-outlined text-primary text-xl" data-icon="mail">mail</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">Email Address</p>
                  <p className="text-sm font-semibold text-primary truncate block w-full">e.sterling@corporate.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-surface-container-lowest rounded-lg shadow-sm">
                  <span className="material-symbols-outlined text-primary text-xl" data-icon="call">call</span>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">Phone Number</p>
                  <p className="text-sm font-semibold text-primary">+1 (555) 293-4812</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-surface-container-lowest rounded-lg shadow-sm">
                  <span className="material-symbols-outlined text-primary text-xl" data-icon="location_on">location_on</span>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">Location</p>
                  <p className="text-sm font-semibold text-primary">Chicago, IL • CST</p>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant/20">
                <Link href="#" className="flex items-center justify-between text-xs font-bold text-primary-container group">
                  View LinkedIn Profile
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-bold text-outline uppercase tracking-widest font-label">Private Notes</h3>
              <button className="p-1 hover:bg-surface-container-highest rounded transition-colors">
                <span className="material-symbols-outlined text-lg" data-icon="add_notes">add_notes</span>
              </button>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-surface-container-lowest rounded-xl shadow-sm">
                <p className="text-xs text-on-surface mb-2 leading-relaxed">Client is highly motivated but concerned about the transition timeline.</p>
                <div className="flex justify-between items-center text-[10px] text-on-surface-variant">
                  <span className="font-bold">By Mark T.</span>
                  <span>2h ago</span>
                </div>
              </div>
              <div className="p-4 bg-surface-container-lowest rounded-xl shadow-sm">
                <p className="text-xs text-on-surface mb-2 leading-relaxed">Sent initial discovery deck. Waiting for feedback on Slide 4.</p>
                <div className="flex justify-between items-center text-[10px] text-on-surface-variant">
                  <span className="font-bold">By Mark T.</span>
                  <span>Yesterday</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Col: Communication Timeline (6/12) */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-primary font-headline">Communication Flow</h3>
              <div className="flex gap-2 bg-surface-container-low p-1 rounded-lg">
                <button className="px-3 py-1 text-[11px] font-bold bg-white text-primary rounded-md shadow-sm">All</button>
                <button className="px-3 py-1 text-[11px] font-bold text-outline hover:text-primary transition-colors">Calls</button>
                <button className="px-3 py-1 text-[11px] font-bold text-outline hover:text-primary transition-colors">Emails</button>
              </div>
            </div>

            {/* Timeline Logic */}
            <div className="relative pl-8 space-y-10 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-outline-variant/30">

              {/* Timeline Item 1 */}
              <div className="relative">
                <div className="absolute -left-[29px] top-1 h-3.5 w-3.5 rounded-full bg-primary border-4 border-surface ring-2 ring-primary/10"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold text-primary">Outgoing Discovery Call</h4>
                  <span className="text-[10px] font-bold text-outline-variant uppercase">Oct 14, 10:30 AM</span>
                </div>
                <div className="bg-surface-container-low p-4 rounded-xl">
                  <p className="text-sm text-on-surface leading-relaxed">Discussed Q4 expansion goals. Lead mentioned a budget of $45k for the initial phase. Needs follow-up deck by Friday.</p>
                  <div className="mt-3 flex gap-2">
                    <span className="px-2 py-1 bg-surface-container-lowest text-[9px] font-bold rounded border border-outline-variant/20 uppercase tracking-tighter">14 mins duration</span>
                    <span className="px-2 py-1 bg-surface-container-lowest text-[9px] font-bold rounded border border-outline-variant/20 uppercase tracking-tighter">Recording Attached</span>
                  </div>
                </div>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative opacity-70 hover:opacity-100 transition-opacity">
                <div className="absolute -left-[29px] top-1 h-3.5 w-3.5 rounded-full bg-outline-variant border-4 border-surface ring-2 ring-outline-variant/10"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold text-primary">Inbound Email: Request for Info</h4>
                  <span className="text-[10px] font-bold text-outline-variant uppercase">Oct 13, 4:15 PM</span>
                </div>
                <div className="bg-surface-container-low/50 p-4 rounded-xl border border-dashed border-outline-variant/30">
                  <p className="text-sm italic text-on-surface-variant">&quot;Could you please clarify the onboarding SLA for enterprise clients?&quot;</p>
                </div>
              </div>

              {/* Timeline Item 3 */}
              <div className="relative">
                <div className="absolute -left-[29px] top-1 h-3.5 w-3.5 rounded-full bg-outline-variant border-4 border-surface ring-2 ring-outline-variant/10"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold text-primary">Introductory Email Sent</h4>
                  <span className="text-[10px] font-bold text-outline-variant uppercase">Oct 12, 11:00 AM</span>
                </div>
                <div className="p-4 rounded-xl border border-outline-variant/20">
                  <div className="flex items-center gap-2 text-on-tertiary-container">
                    <span className="material-symbols-outlined text-sm" data-icon="visibility">visibility</span>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest">Opened 3 times</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Col: Docs & Qual (3/12) */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
          {/* Qualification Summary */}
          <div className="bg-primary p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 h-24 w-24 bg-white/5 rounded-full"></div>
            <h3 className="text-xs font-bold text-primary-fixed uppercase tracking-widest mb-6 font-label">Intake Vitals</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[11px] font-medium opacity-80">Qualification Score</span>
                  <span className="text-lg font-black tracking-tight">84%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary-fixed-dim w-[84%]"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                  <p className="text-[9px] font-bold text-primary-fixed uppercase mb-1">Status</p>
                  <p className="text-xs font-bold">Active</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                  <p className="text-[9px] font-bold text-primary-fixed uppercase mb-1">Source</p>
                  <p className="text-xs font-bold">LinkedIn</p>
                </div>
              </div>
            </div>
          </div>

          {/* Document Checklist */}
          <div className="bg-surface-container-low p-6 rounded-2xl">
            <h3 className="text-xs font-bold text-outline uppercase tracking-widest mb-6 font-label">Critical Documents</h3>
            <ul className="space-y-3">
              <li className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl group hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-tertiary-container" data-icon="check_circle" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="text-xs font-bold text-primary">Signed NDA</span>
                </div>
                <span className="material-symbols-outlined text-outline-variant text-lg" data-icon="description">description</span>
              </li>

              <li className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-error" data-icon="error" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                  <span className="text-xs font-bold text-primary">Financial Statement</span>
                </div>
                <button className="bg-primary text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-sm" data-icon="upload">upload</span>
                </button>
              </li>

              <li className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl group border-2 border-dashed border-error/20">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-error" data-icon="cancel" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
                  <span className="text-xs font-bold text-primary">Tax ID (W9)</span>
                </div>
                <button className="flex items-center gap-1 text-[10px] font-black text-error uppercase">
                  Urgent
                </button>
              </li>

              <li className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl group opacity-60">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-outline-variant" data-icon="circle" style={{ fontVariationSettings: "'FILL' 0" }}>circle</span>
                  <span className="text-xs font-bold text-primary">Client Questionnaire</span>
                </div>
                <span className="material-symbols-outlined text-outline-variant text-lg" data-icon="cloud_upload">cloud_upload</span>
              </li>
            </ul>

            <button className="w-full mt-6 py-3 bg-surface-container-highest border border-outline-variant/30 rounded-xl text-primary font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors">
              Request missing docs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
