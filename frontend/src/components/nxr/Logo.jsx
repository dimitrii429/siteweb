export const Logo = ({ className = "", size = "text-2xl" }) => (
  <div className={`font-display font-extrabold leading-none select-none ${className}`}>
    <div className={`${size} tracking-tight flex items-baseline`}>
      <span className="text-white">N</span>
      <span className="text-[#2563FF]">X</span>
      <span className="text-white">R</span>
    </div>
    <div className="text-[0.55rem] font-semibold tracking-[0.55em] text-[#8B8895] mt-1 pl-[2px]">
      STUDIO
    </div>
  </div>
);
