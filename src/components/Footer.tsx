export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-xs font-bold">N</div>
          <span className="font-semibold">New You</span>
        </div>
        <p className="text-white/30 text-sm text-center">
          Built with care for your mental wellness. Not a substitute for professional help.
        </p>
        <p className="text-white/20 text-xs">© {new Date().getFullYear()} New You</p>
      </div>
    </footer>
  );
}
