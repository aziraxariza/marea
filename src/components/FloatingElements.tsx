import { CSSProperties } from "react";

interface SvgProps {
  className?: string;
  size?: number;
  style?: CSSProperties;
}

const DrawnStar = ({ className = "", size = 24, style }: SvgProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style}>
    <path
      d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="currentColor"
      fillOpacity="0.08"
    />
  </svg>
);

const SmallStar = ({ className = "", size = 16, style }: SvgProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} style={style}>
    <path
      d="M8 1L9 6.5L14.5 8L9 9.5L8 15L7 9.5L1.5 8L7 6.5L8 1Z"
      stroke="currentColor"
      strokeWidth="0.8"
      fill="currentColor"
      fillOpacity="0.1"
    />
  </svg>
);

const Cloud = ({ className = "", style }: { className?: string; style?: CSSProperties }) => (
  <svg width="140" height="70" viewBox="0 0 140 70" fill="none" className={className} style={style}>
    <ellipse cx="70" cy="45" rx="55" ry="20" fill="currentColor" fillOpacity="0.04" />
    <ellipse cx="45" cy="35" rx="35" ry="22" fill="currentColor" fillOpacity="0.03" />
    <ellipse cx="95" cy="37" rx="28" ry="18" fill="currentColor" fillOpacity="0.03" />
  </svg>
);

const FloatingElements = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <DrawnStar className="absolute top-[12%] left-[6%] text-marea-pink animate-twinkle" size={18} />
    <DrawnStar className="absolute top-[22%] right-[10%] text-marea-lavender animate-twinkle" size={24} style={{ animationDelay: "1.2s" }} />
    <SmallStar className="absolute top-[38%] left-[12%] text-marea-yellow animate-twinkle" size={12} style={{ animationDelay: "0.6s" }} />
    <DrawnStar className="absolute top-[58%] right-[6%] text-marea-teal animate-twinkle" size={20} style={{ animationDelay: "2.2s" }} />
    <SmallStar className="absolute top-[72%] left-[4%] text-marea-pink animate-twinkle" size={14} style={{ animationDelay: "1.8s" }} />
    <SmallStar className="absolute top-[48%] left-[55%] text-marea-yellow animate-twinkle" size={10} style={{ animationDelay: "2.8s" }} />

    <Cloud className="absolute top-[6%] left-[55%] text-marea-lavender animate-drift" />
    <Cloud className="absolute top-[35%] left-[-8%] text-marea-pink animate-drift" style={{ animationDelay: "5s" }} />
    <Cloud className="absolute top-[70%] right-[-5%] text-marea-teal animate-drift" style={{ animationDelay: "9s" }} />
  </div>
);

export default FloatingElements;
