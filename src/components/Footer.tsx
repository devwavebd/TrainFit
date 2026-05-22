export default function Footer() {
  const currentYear = new Date().getFullYear(); // Although original was 2020, let's make it dynamic or hardcode 2020 if strict. Let's stick to true dynamic but note original. Using dynamic is better.

  return (
    <footer className="bg-zinc-950 border-t border-white/10 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="text-zinc-500 text-sm text-center md:text-left">
          © {currentYear} ManMade Fitness | Powered by: SethLife
        </div>

        <div className="flex items-center space-x-6 text-sm font-medium text-zinc-400">
          <a href="https://www.facebook.com/manmadefit/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
          <a href="https://www.instagram.com/manmadefit/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
          <a href="https://www.snapchat.com/add/manmadefitness" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Snapchat</a>
          <a href="http://app.wodify.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Wodify</a>
        </div>

      </div>
    </footer>
  );
}
