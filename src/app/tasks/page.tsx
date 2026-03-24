import Image from 'next/image';

export default function TasksPage() {
  return (
    <div className="p-8 min-h-[calc(100vh-64px)] relative">
      {/* Page Header & Lead Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-secondary-container bg-primary-container/10 px-3 py-1 rounded-full w-fit">
            <span className="material-symbols-outlined text-sm" data-icon="info" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            <span className="text-xs font-bold uppercase tracking-wider font-label">Active Intake</span>
          </div>
          <h2 className="text-4xl font-extrabold text-primary tracking-tight font-headline">Eleanor Vance</h2>
          <p className="text-on-surface-variant flex items-center gap-2">
            <span className="font-semibold">Case ID:</span> IV-90822
            <span className="mx-2 text-outline-variant">/</span>
            <span className="font-semibold">Type:</span> Corporate Litigation
          </p>
        </div>

        {/* Progress Tracker (Asymmetric Circular Design) */}
        <div className="flex items-center gap-6 bg-surface-container-low p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle className="text-surface-container-highest" cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeWidth="6"></circle>
              <circle className="text-primary-container" cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeDasharray="213.6" strokeDashoffset="170.8" strokeWidth="6"></circle>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-xl font-black text-primary font-headline">20%</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-primary font-headline">Phase 1: Initial Contact</p>
            <p className="text-xs text-on-surface-variant">Step 1 of 5 completed</p>
            <div className="flex gap-1 mt-2">
              <div className="h-1 w-6 rounded-full bg-primary-container"></div>
              <div className="h-1 w-6 rounded-full bg-surface-container-highest"></div>
              <div className="h-1 w-6 rounded-full bg-surface-container-highest"></div>
              <div className="h-1 w-6 rounded-full bg-surface-container-highest"></div>
              <div className="h-1 w-6 rounded-full bg-surface-container-highest"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Task Checklist Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Column: Tasks List */}
        <div className="xl:col-span-8 space-y-8">

          {/* Section: Initial Contact (Active) */}
          <section className="bg-surface-container-lowest rounded-xl p-8 shadow-sm ring-1 ring-primary/5">
            <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold text-primary font-headline">Initial Contact</h3>
                <p className="text-sm text-on-surface-variant">Establishing connection and basic intent.</p>
              </div>
              <button className="text-xs font-bold text-primary-container bg-primary-fixed px-4 py-2 rounded-lg hover:brightness-95 transition-all">
                Mark Section Complete
              </button>
            </div>

            <div className="space-y-4">
              {/* Task Item - Completed */}
              <div className="flex items-center justify-between p-4 bg-surface rounded-xl hover:bg-surface-container-low transition-colors group">
                <div className="flex items-center gap-4">
                  <button className="w-6 h-6 rounded-lg border-2 border-primary-container flex items-center justify-center bg-primary-container text-white">
                    <span className="material-symbols-outlined text-sm" data-icon="check">check</span>
                  </button>
                  <div>
                    <p className="font-bold text-primary text-sm">Review Intake Form Submission</p>
                    <p className="text-xs text-on-surface-variant">Completed on Oct 12, 10:14 AM</p>
                  </div>
                </div>
                <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">Completed</span>
              </div>

              {/* Task Item - In Progress */}
              <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl ring-1 ring-primary-container/20 group">
                <div className="flex items-center gap-4">
                  <button className="w-6 h-6 rounded-lg border-2 border-outline-variant hover:border-primary-container transition-colors flex items-center justify-center">
                  </button>
                  <div>
                    <p className="font-bold text-primary text-sm">Direct Phone Outreach</p>
                    <p className="text-xs text-on-surface-variant">Priority: High • Est. 15 mins</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-container animate-pulse text-sm" data-icon="pending" style={{ fontVariationSettings: "'FILL' 1" }}>pending</span>
                  <span className="text-primary-container text-[10px] font-bold uppercase tracking-tighter">In Progress</span>
                </div>
              </div>

              {/* Task Item - Not Started */}
              <div className="flex items-center justify-between p-4 bg-surface rounded-xl group opacity-60 hover:opacity-100 transition-all">
                <div className="flex items-center gap-4">
                  <button className="w-6 h-6 rounded-lg border-2 border-outline-variant flex items-center justify-center">
                  </button>
                  <div>
                    <p className="font-bold text-primary text-sm">Conflict of Interest Scan</p>
                    <p className="text-xs text-on-surface-variant">Automated system check required</p>
                  </div>
                </div>
                <span className="bg-surface-container-highest text-on-surface-variant text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">Not Started</span>
              </div>
            </div>
          </section>

          {/* Section: Document Collection (Upcoming) */}
          <section className="bg-surface-container-low rounded-xl p-8 opacity-70 grayscale-[0.5] hover:opacity-100 hover:grayscale-0 transition-all">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold text-primary opacity-60 font-headline">Document Collection</h3>
                <p className="text-sm text-on-surface-variant">Gathering all relevant legal and identity papers.</p>
              </div>
              <span className="material-symbols-outlined text-outline" data-icon="lock">lock</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 border border-dashed border-outline-variant rounded-xl">
                <div className="w-6 h-6 rounded-lg border-2 border-outline-variant/30"></div>
                <p className="text-sm font-medium text-outline">Request ID & Proof of Address</p>
              </div>
              <div className="flex items-center gap-4 p-4 border border-dashed border-outline-variant rounded-xl">
                <div className="w-6 h-6 rounded-lg border-2 border-outline-variant/30"></div>
                <p className="text-sm font-medium text-outline">Upload Retainer Agreement (Draft)</p>
              </div>
            </div>
          </section>

          {/* Section: Triage & Handoff (Bottom Layers) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-primary font-headline">Triage</h4>
                <span className="text-[10px] font-bold bg-white px-2 py-1 rounded text-outline-variant">PHASE 3</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4">4 Tasks Pending</p>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-outline-variant w-0"></div>
              </div>
            </div>

            <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-primary font-headline">Handoff</h4>
                <span className="text-[10px] font-bold bg-white px-2 py-1 rounded text-outline-variant">PHASE 4</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4">Finalizing for Legal Review</p>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-outline-variant w-0"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar / Meta Data */}
        <div className="xl:col-span-4 space-y-8 sticky top-24">

          {/* Quick Lead Profile Card */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm ring-1 ring-primary/5">
            <div className="h-32 relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5ZiMTv4Jl7cq6WbZVfZRsmwY0-a4awKXpkl_reaqKQtTWwymyolKXjjk2L3_8in6Idgtdhwz7cp3bJHD_EIQQXV3JVLwT-cEdUytDlb3ZOtlVsPgPHEcwnSDbyCY4eJ1GfsLynfluWjmgiR-Bc9tQuh9XgzYLLDDDD2TIGgwSdDQhYMPmSy3jEslk9W_VPvDPTImhcUg9C6NhRGs_lS_fVkrLNmIZ1DTlst3Dj3CeoUdqn0RJ2_QB8yK3E1ITRQFlrLGkJSoJJIKe"
                alt="Modern office architecture"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-4 left-6">
                <span className="bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold px-2 py-1 rounded-full uppercase font-label">Priority: High</span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">EV</div>
                <div>
                  <h4 className="font-bold text-primary font-headline">Eleanor Vance</h4>
                  <p className="text-xs text-on-surface-variant">vance.corp@email.com</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-3 rounded-lg">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-1 font-label">Source</p>
                  <p className="text-xs font-bold text-primary">Referral (External)</p>
                </div>
                <div className="bg-surface-container-low p-3 rounded-lg">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-1 font-label">Time in Stage</p>
                  <p className="text-xs font-bold text-primary">2.4 Hours</p>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="text-xs font-bold text-primary uppercase tracking-widest font-label">Team Assigned</h5>
                <div className="flex -space-x-2">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCviSBulop2zP03F-S9Xsrlysbsrcq9Yk6By0IQqtcg7BrXkvJsKvHsw4eupNl532WevgpHiJJFTl0sWKSdqyz01f7oZOYjdwD8TZ3Na9H5CxzshrkbJ9QaPhvpabE5NTN_MYbufFPf4Z7dJa-aU-9ucjC52qYQsH9G_ZOQ8PKw0golWXmZuGCMLtdMZbY10PJogHxTnzUQpHEklaDDKE1Qzj2us4hdqKFINzyONmsGN488bioBzkHxVKgaXmcbfAFHvAR0_TWytJGl"
                    alt="Team member"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border-2 border-white object-cover"
                    unoptimized
                  />
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1o2rhoB-twBV_ZH3FvJf9mP8WgBAMQn4_OW19da6r8KC9022hMbt2miobuTOM4VlTsOtiJ_UayoT_yKkN42SPUnqohAmS1IASTg7tcOmU46T4obqXVeqZ4yiCheZtM0tYIWyc9p48_zyiWokS8_NObmmTLZ9zf3Z0xzLZlin8zfPsHr9ITmaBy-tOTsW-DGH4eV-ZJveQSEmtr0imyM18W9_f_qfKFaljytTGP2k6g0bHyREebsQqpsAzsKqBXaBrSZQ8IBoTr350"
                    alt="Team member"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border-2 border-white object-cover"
                    unoptimized
                  />
                  <div className="h-8 w-8 rounded-full border-2 border-white bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">+2</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity Feed (Editorial Style) */}
          <div className="bg-primary p-8 rounded-xl text-white">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-headline font-bold text-lg">Activity Log</h4>
              <span className="material-symbols-outlined text-on-primary-container" data-icon="history">history</span>
            </div>

            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
              <div className="relative pl-8">
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-primary ring-4 ring-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[12px]" data-icon="edit">edit</span>
                </div>
                <p className="text-xs font-bold">Intake Form Reviewed</p>
                <p className="text-[10px] text-on-primary-container">Today, 10:14 AM by Sarah K.</p>
              </div>

              <div className="relative pl-8">
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-primary ring-4 ring-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[12px]" data-icon="mail">mail</span>
                </div>
                <p className="text-xs font-bold">Email Outreach Sent</p>
                <p className="text-[10px] text-on-primary-container">Today, 09:45 AM (Automated)</p>
              </div>

              <div className="relative pl-8">
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-primary ring-4 ring-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[12px]" data-icon="person_add">person_add</span>
                </div>
                <p className="text-xs font-bold">Lead Created</p>
                <p className="text-[10px] text-on-primary-container">Yesterday, 4:30 PM</p>
              </div>
            </div>

            <button className="w-full mt-8 py-2 text-xs font-bold text-on-primary-container hover:text-white transition-colors flex items-center justify-center gap-2">
              View Full History <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </div>

        </div>
      </div>

      {/* FAB for Task Creation (Contextual) */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group">
        <span className="material-symbols-outlined" data-icon="add_task">add_task</span>
        <span className="absolute right-full mr-4 bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">New Task</span>
      </button>
    </div>
  );
}
