export default function ExceptionsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="text-primary font-bold tracking-widest text-[10px] uppercase font-label">Operational Oversight</span>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mt-1 font-headline">Exceptions & Blockers</h2>
          <p className="text-on-surface-variant mt-2 max-w-lg">Identify and resolve systemic bottlenecks and individual lead impediments in real-time.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="bg-surface-container-low px-4 py-3 rounded-xl flex items-center gap-4">
            <div className="h-10 w-1 bg-error rounded-full"></div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-label">Critical Blockers</p>
              <p className="text-xl font-bold text-error font-headline">12 Active</p>
            </div>
          </div>
          <div className="bg-surface-container-low px-4 py-3 rounded-xl flex items-center gap-4">
            <div className="h-10 w-1 bg-tertiary-container rounded-full"></div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-label">Resolved Today</p>
              <p className="text-xl font-bold text-on-tertiary-container font-headline">48 Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Layout for Stats & Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Analysis Card */}
        <div className="lg:col-span-1 bg-surface-container-low p-6 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-headline font-bold text-on-surface">Trend Analysis</h3>
              <span className="material-symbols-outlined text-on-surface-variant text-lg">insights</span>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-semibold text-on-surface mb-2 font-label">
                  <span>Missing Info</span>
                  <span>42%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '42%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-on-surface mb-2 font-label">
                  <span>No Response</span>
                  <span>31%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary-fixed-dim rounded-full" style={{ width: '31%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-on-surface mb-2 font-label">
                  <span>Ineligible</span>
                  <span>18%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-outline rounded-full" style={{ width: '18%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-on-surface-variant mt-8 leading-relaxed italic">
            &quot;Missing documentation&quot; remains the primary friction point this quarter.
          </p>
        </div>

        {/* Featured Exception Spotlight (Glassmorphism Card) */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-xl bg-primary text-white p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container opacity-90"></div>
          {/* Decorative background element */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary-fixed-dim/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-error px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-label">Priority Red</span>
                <h3 className="text-2xl font-headline font-bold mt-3">Urgent: Financial Conflict</h3>
                <p className="text-on-primary-container text-sm mt-1 max-w-sm">Lead ID #7728-X (H. Jameson) flagged for overlapping funding sources. Manual intervention required.</p>
              </div>
              <span className="material-symbols-outlined text-4xl opacity-50">warning</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-white text-primary px-6 py-2.5 rounded-lg font-bold text-sm hover:scale-[1.02] transition-transform">Investigate Lead</button>
              <button className="bg-primary-container text-white px-6 py-2.5 rounded-lg font-bold text-sm border border-on-primary-container/20 hover:bg-primary-container/80 transition-all">Dismiss Flag</button>
            </div>
          </div>
        </div>
      </div>

      {/* Exception List Section */}
      <div className="bg-surface-container-low rounded-xl overflow-hidden">
        <div className="p-6 flex justify-between items-center border-b border-outline-variant/10">
          <h3 className="font-headline font-bold text-on-surface">Active Exception Registry</h3>
          <div className="flex items-center gap-2">
            <button className="text-xs font-bold text-on-surface-variant bg-surface-container-highest px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition-all">Filter</button>
            <button className="text-xs font-bold text-on-surface-variant bg-surface-container-highest px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition-all">Export CSV</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-high/50">
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-label">Lead Entity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-label">Issue / Reason</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-label">Date Flagged</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-label">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right font-label">Resolution Workflow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {/* Row 1 */}
              <tr className="hover:bg-surface-container-lowest transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary-fixed-dim/20 flex items-center justify-center text-primary font-bold text-xs">RJ</div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">Richard Jenkins</p>
                      <p className="text-[10px] text-on-surface-variant">LID-99021</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-error">
                    <span className="material-symbols-outlined text-sm">cancel</span>
                    <span className="text-sm font-medium">Missing Info</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-0.5 ml-6">Employment Verification (W2) missing</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm text-on-surface">Oct 24, 2023</p>
                  <p className="text-[10px] text-on-surface-variant">2 days ago</p>
                </td>
                <td className="px-6 py-5">
                  <span className="bg-error-container text-on-error-container text-[10px] font-bold px-2.5 py-1 rounded-full">Blocked</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-[10px] font-bold text-primary hover:bg-primary-fixed px-3 py-1.5 rounded-lg transition-all">Request Info</button>
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-error transition-colors">more_vert</button>
                  </div>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="bg-surface-container-lowest transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-tertiary-fixed/30 flex items-center justify-center text-on-tertiary-fixed-variant font-bold text-xs">SK</div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">Sarah Kaine</p>
                      <p className="text-[10px] text-on-surface-variant">LID-99044</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    <span className="text-sm font-medium">No Response</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-0.5 ml-6">3rd contact attempt failed</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm text-on-surface">Oct 25, 2023</p>
                  <p className="text-[10px] text-on-surface-variant">Yesterday</p>
                </td>
                <td className="px-6 py-5">
                  <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2.5 py-1 rounded-full">Dormant</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-[10px] font-bold text-error hover:bg-error-container px-3 py-1.5 rounded-lg transition-all">Disqualify</button>
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
                  </div>
                </td>
              </tr>

              {/* Row 3 */}
              <tr className="hover:bg-surface-container-lowest transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-outline/20 flex items-center justify-center text-on-surface-variant font-bold text-xs">MA</div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">Michael Aris</p>
                      <p className="text-[10px] text-on-surface-variant">LID-98912</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-outline">
                    <span className="material-symbols-outlined text-sm">warning</span>
                    <span className="text-sm font-medium">Ineligible</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-0.5 ml-6">Geographic restriction applies</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm text-on-surface">Oct 22, 2023</p>
                  <p className="text-[10px] text-on-surface-variant">4 days ago</p>
                </td>
                <td className="px-6 py-5">
                  <span className="bg-surface-container-highest text-on-surface-variant text-[10px] font-bold px-2.5 py-1 rounded-full">Pending Review</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-[10px] font-bold text-primary hover:bg-primary-fixed px-3 py-1.5 rounded-lg transition-all">Manual Override</button>
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-error transition-colors">more_vert</button>
                  </div>
                </td>
              </tr>

              {/* Row 4 */}
              <tr className="hover:bg-surface-container-lowest transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary font-bold text-xs">LV</div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">Linda Vance</p>
                      <p className="text-[10px] text-on-surface-variant">LID-99056</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-error">
                    <span className="material-symbols-outlined text-sm">sync_problem</span>
                    <span className="text-sm font-medium">Conflict</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-0.5 ml-6">Duplicate record in Salesforce</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm text-on-surface">Oct 26, 2023</p>
                  <p className="text-[10px] text-on-surface-variant">Today</p>
                </td>
                <td className="px-6 py-5">
                  <span className="bg-error-container text-on-error-container text-[10px] font-bold px-2.5 py-1 rounded-full">Urgent</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="text-[10px] font-bold text-primary hover:bg-primary-fixed px-3 py-1.5 rounded-lg transition-all">Merge Leads</button>
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-error transition-colors">more_vert</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-surface-container-high/30 border-t border-outline-variant/5 flex flex-wrap justify-between items-center gap-4">
          <p className="text-[10px] font-medium text-on-surface-variant">Showing 1-4 of 12 active exceptions</p>
          <div className="flex gap-1">
            <button className="p-1.5 hover:bg-surface-container-highest rounded-md transition-all">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="p-1.5 hover:bg-surface-container-highest rounded-md transition-all">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Insight Footer */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
        <div className="h-12 w-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
          <span className="material-symbols-outlined">lightbulb</span>
        </div>
        <div className="text-center sm:text-left">
          <h4 className="font-bold text-sm text-on-surface">Proactive Insight: Documentation Delays</h4>
          <p className="text-xs text-on-surface-variant max-w-2xl mt-0.5 leading-relaxed">
            Automated analysis suggests 68% of &apos;Missing Info&apos; flags could be avoided by enabling the &apos;Instant Document Upload&apos; feature for mobile intakes. Would you like to view the conversion impact report?
          </p>
        </div>
        <button className="sm:ml-auto text-xs font-bold text-primary hover:underline whitespace-nowrap">View Report</button>
      </div>
    </div>
  );
}
