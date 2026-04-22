export default function Logo({ size = 'md', light = false }) {
  const sizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-2xl', xl: 'text-3xl' };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="#C6A75E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 17l6-6 4 4 8-8" />
            <path d="M14 7h7v7" />
          </svg>
        </div>
      </div>
      <div
        className={`${sizes[size]} font-semibold tracking-tight ${
          light ? 'text-white' : 'text-neutral-900'
        }`}
      >
        Arvest<span style={{ color: '#C6A75E' }}> Pilot</span>
      </div>
    </div>
  );
}
