export function MobileNavbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-[#111343] px-5 py-4">
      <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-2xl text-white">
        Sidra Batool
      </span>
      <a
        href="https://drive.google.com/file/d/1DNr_QcUbUXw1no-wMLf7XqmGeJ0JyTLh/view"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.11)] px-4 py-2 font-['Inter:Regular',sans-serif] text-sm text-white"
      >
        Open Resume
      </a>
    </nav>
  );
}
