import Link from 'next/link';
import Image from 'next/image';

export function TopNavBar() {
  return (
    <header className="sticky top-0 z-30 flex justify-between items-center px-8 h-16 w-full bg-[#faf9fd]/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="flex items-center gap-8 flex-1">
        <div className="relative w-full max-w-md group">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-[#002046] transition-colors" data-icon="search">
            search
          </span>
          <input
            type="text"
            placeholder="Search leads, tasks or appointments..."
            className="w-full bg-[#efedf1] border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#002046]/20 transition-all placeholder:text-[#74777f] focus:outline-none"
          />
        </div>

        <nav className="hidden md:flex gap-6 items-center">
          <Link href="#" className="text-slate-500 hover:text-[#002046] transition-colors text-sm font-medium font-label">Dashboard</Link>
          <Link href="#" className="text-slate-500 hover:text-[#002046] transition-colors text-sm font-medium font-label">My Tasks</Link>
          <Link href="#" className="text-slate-500 hover:text-[#002046] transition-colors text-sm font-medium font-label">Recent</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-5 py-2 bg-gradient-to-br from-[#002046] to-[#1b365d] text-white rounded-full text-sm font-bold shadow-md hover:brightness-110 active:scale-95 transition-all">
          Quick Intake
        </button>

        <div className="flex items-center gap-2">
          <button className="hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-2 transition-colors relative">
            <span className="material-symbols-outlined text-slate-600" data-icon="notifications">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#ba1a1a] rounded-full"></span>
          </button>
          <button className="hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-2 transition-colors">
            <span className="material-symbols-outlined text-slate-600" data-icon="help_center">help_center</span>
          </button>

          <div className="h-8 w-8 rounded-full overflow-hidden ml-2 cursor-pointer border-2 border-[#d6e3ff] bg-[#e3e2e6]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdHuiYnLsEbJS8L6zXJTGLw6b7c2-Ecna0Xy37mPdobBFIabXXRdpkoZZ9hhO9XygRNpn-qbbm35e1u8_qBKPcSd4ywLb2tKAB9QyrWNRTq_cF6gSpOI9QstZYCUiZlzHKvkWy67p1JikKHvPeKALu6JTLLXc27W5lFNgpbn85SBkRFVIDz3C782wrkATSdRDsQbtl6WnelXTPEAb3fp1KnYl3WNe1W4e2FhgbDCCHjxjt57BAuN9j_DK1zfQp0pOu3f3elfg38d6E"
              alt="User Avatar"
              width={32}
              height={32}
              className="h-full w-full object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>
    </header>
  );
}
