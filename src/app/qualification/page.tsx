import Image from 'next/image';

export default function QualificationPage() {
  return (
    <div className="p-12 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 text-on-surface-variant text-xs mb-3 font-label tracking-wide uppercase">
            <span>Leads</span>
            <span className="material-symbols-outlined text-[14px]" data-icon="chevron_right">chevron_right</span>
            <span className="text-primary font-bold">Qualification & Triage</span>
          </nav>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Qualify Prospect</h2>
          <p className="text-on-surface-variant mt-2 max-w-xl">
            Determine lead viability and routing through structured architectural intelligence assessment.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-surface-container-low p-2 rounded-xl">
          <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0 bg-white">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyZ_Fkid8OwO1osFP-kyzAnxZOSxPszN5dUWLqEig0A-KWnLzvp0Rl-ZIIfb8c_7rKfsVEciHHHw-plX88uuFhD6kEMrCN82lhWyg2jaO1G4JrwDVGEuE_wE3xHzpFO9lVBE5IWDZ1-eJ93djdBuslohH2RV1vE-fh1puhYTkR-PmpYV33CIGqLriHm1h0Q7nvhxrrfJGLuYP60u-cstvYLfzKLvybSrKVoHNz82FHaoP74QLkqKIdAYeM-prAYPaSs_1rpiQHNV5G"
              alt="Lead"
              width={48}
              height={48}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
          <div>
            <p className="font-bold text-sm text-on-surface leading-tight">Julian Sterling</p>
            <p className="text-xs text-on-surface-variant">Sterling & Associates • ID: #TR-8821</p>
          </div>
          <button className="ml-4 p-2 hover:bg-surface-container-high rounded-lg transition-colors">
            <span className="material-symbols-outlined" data-icon="swap_horiz">swap_horiz</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: The Triage Form (8/12) */}
        <div className="col-span-12 lg:col-span-8 space-y-8">

          {/* Section: Categorization */}
          <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm">
            <h3 className="font-headline text-xl font-bold mb-6 flex items-center gap-3">
              <span className="h-8 w-8 bg-primary/5 text-primary flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-[20px]" data-icon="category">category</span>
              </span>
              Categorization
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 font-label">Lead Source Type</label>
                <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm focus:ring-primary focus:ring-2 appearance-none outline-none">
                  <option>Inbound (Organic)</option>
                  <option>Referral (Network)</option>
                  <option>Outreach (Cold)</option>
                  <option>Event / Conference</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 font-label">Lead Priority Level</label>
                <div className="flex gap-2">
                  <button className="flex-1 py-3 px-4 rounded-xl text-sm font-semibold bg-error-container text-on-error-container border-2 border-transparent hover:border-error transition-all">Hot</button>
                  <button className="flex-1 py-3 px-4 rounded-xl text-sm font-semibold bg-secondary-container text-on-secondary-container border-2 border-transparent hover:border-secondary transition-all">Warm</button>
                  <button className="flex-1 py-3 px-4 rounded-xl text-sm font-semibold bg-surface-container-high text-on-surface-variant border-2 border-transparent hover:border-outline-variant transition-all">Cold</button>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Qualification Logic */}
          <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm">
            <h3 className="font-headline text-xl font-bold mb-6 flex items-center gap-3">
              <span className="h-8 w-8 bg-primary/5 text-primary flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-[20px]" data-icon="fact_check">fact_check</span>
              </span>
              Qualification Criteria
            </h3>

            <div className="space-y-6">
              <div className="p-4 rounded-xl border border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                <p className="text-sm font-medium mb-4">1. Does the prospect possess the mandatory infrastructure for integration?</p>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q1" className="text-primary focus:ring-primary h-4 w-4" />
                    <span className="text-sm">Verified Ready</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q1" className="text-primary focus:ring-primary h-4 w-4" />
                    <span className="text-sm">Modification Required</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q1" className="text-primary focus:ring-primary h-4 w-4" />
                    <span className="text-sm">Non-Compatible</span>
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                <p className="text-sm font-medium mb-4">2. Strategic Alignment Score (0-10)</p>
                <input type="range" min="0" max="10" step="1" className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary" />
                <div className="flex justify-between mt-2 text-[10px] text-on-surface-variant font-bold">
                  <span>LOW ALIGNMENT</span>
                  <span>MID</span>
                  <span>STRATEGIC PARTNER</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 font-label">Triage Assessment Notes</label>
                <textarea
                  className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm focus:ring-primary focus:ring-2 resize-none outline-none"
                  rows={4}
                  placeholder="Enter key observations, red flags, or potential synergies..."
                ></textarea>
              </div>
            </div>
          </section>

          {/* Section: Decision Hub */}
          <section className="bg-primary-container rounded-2xl p-8 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="font-headline text-xl font-bold mb-1">Final Triage Outcome</h3>
                <p className="text-on-primary-container text-sm">Action cannot be undone without manual override.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="bg-tertiary-fixed text-on-tertiary-fixed px-6 py-3 rounded-xl font-bold text-sm hover:brightness-110 transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]" data-icon="check_circle">check_circle</span>
                  Qualified
                </button>
                <button className="bg-surface-container-highest/20 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-white/10 transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]" data-icon="pending">pending</span>
                  Needs Follow-up
                </button>
                <button className="bg-error text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-error/90 transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]" data-icon="cancel">cancel</span>
                  Unqualified
                </button>
              </div>
            </div>
          </section>

        </div>

        {/* Right Column: Context & History (4/12) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">

          {/* Quick Actions Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/5">
            <h4 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-6">Immediate Actions</h4>
            <div className="space-y-3">
              <button className="w-full py-4 px-4 bg-primary text-white rounded-xl font-bold text-sm hover:shadow-lg hover:translate-y-[-1px] transition-all flex items-center justify-between">
                Submit Triage
                <span className="material-symbols-outlined" data-icon="rocket_launch">rocket_launch</span>
              </button>
              <button className="w-full py-3 px-4 bg-surface-container-low text-on-surface-variant rounded-xl font-bold text-sm hover:bg-surface-container-high transition-all flex items-center justify-between">
                Refer to Team
                <span className="material-symbols-outlined" data-icon="share">share</span>
              </button>
              <button className="w-full py-3 px-4 bg-transparent text-error rounded-xl font-bold text-sm hover:bg-error/5 transition-all flex items-center justify-between">
                Archive Lead
                <span className="material-symbols-outlined" data-icon="archive">archive</span>
              </button>
            </div>
          </div>

          {/* Triage Insights */}
          <div className="bg-surface-container-low rounded-2xl p-6">
            <h4 className="font-bold text-sm text-on-surface-variant uppercase tracking-wider mb-4">Recent Triage Velocity</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">Today&apos;s Qualified</span>
                <span className="text-sm font-bold text-primary">12/15</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[80%]"></div>
              </div>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Your current triage accuracy is <strong>94.2%</strong>. This lead matches the profile of 4 high-value conversions from last quarter.
              </p>
            </div>
          </div>

          {/* Guidance / Context Image */}
          <div className="relative group overflow-hidden rounded-2xl aspect-square shadow-md">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB18k2DXwzNW0rftENDOIIawM_UOiZiqU-w7YqZl71pY2BNEop9kPB0L-vkIK_B1KM2hF_-GoNwjW2TPj-hCOhU2nJTe3xZAOulwlbway50GJVTbTBx-m8i76FuP2IRxbC5IYz9FP_mHDj-7Vax3wLvECVILLaBClsJllXbWZpvAtFuO9mcZbFxfmgwP2G8O-plL6HMIVafkFwvQaPSd30FFUjpuXdYgYVhxcN2FGcJtb7JAn4HfuqXT5B1VQ4XwpnwoBGK_1jgFnWu"
              alt="Corporate Office"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-6">
              <div>
                <span className="text-[10px] font-bold text-tertiary-fixed tracking-[.2em] uppercase">Contextual Intel</span>
                <h5 className="text-white font-bold text-lg leading-tight mt-1">Prospect Local Market: High Growth</h5>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Progress Indicator (Sleek Needle Design) */}
      <div className="fixed bottom-12 right-12 w-64 bg-surface-container-lowest/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-outline-variant/10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase">Progress Tracker</span>
          <span className="text-[10px] font-bold text-primary">65% Complete</span>
        </div>
        <div className="flex gap-1 h-1">
          <div className="flex-1 bg-primary-container rounded-full"></div>
          <div className="flex-1 bg-primary-container rounded-full"></div>
          <div className="flex-1 bg-primary-container rounded-full"></div>
          <div className="flex-1 bg-surface-container-highest rounded-full"></div>
          <div className="flex-1 bg-surface-container-highest rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
