"use client";

type Props = {
  imageKey: string;
  color?: string;
  className?: string;
};

// رسومات خطية أصلية بسيطة لكل نوع منتج، يمكن تلوينها حسب اللون المختار
export default function ProductArt({ imageKey, color = "#5b3a29", className = "" }: Props) {
  const stroke = "#2e2118";
  const common = { strokeWidth: 1.4, stroke, fill: color };

  switch (imageKey) {
    case "bed":
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect x="20" y="70" width="180" height="55" rx="10" {...common} />
          <rect x="20" y="40" width="22" height="50" rx="6" fill={color} stroke={stroke} strokeWidth="1.4" />
          <rect x="35" y="95" width="55" height="20" rx="4" fill="#fbf8f1" stroke={stroke} strokeWidth="1" />
          <rect x="95" y="95" width="55" height="20" rx="4" fill="#fbf8f1" stroke={stroke} strokeWidth="1" opacity="0.85" />
          <line x1="20" y1="135" x2="20" y2="150" stroke={stroke} strokeWidth="3" />
          <line x1="200" y1="135" x2="200" y2="150" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case "table":
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect x="15" y="55" width="190" height="14" rx="3" {...common} />
          <line x1="35" y1="69" x2="35" y2="140" stroke={stroke} strokeWidth="4" />
          <line x1="185" y1="69" x2="185" y2="140" stroke={stroke} strokeWidth="4" />
          <line x1="55" y1="69" x2="55" y2="130" stroke={stroke} strokeWidth="2" opacity="0.5" />
          <line x1="165" y1="69" x2="165" y2="130" stroke={stroke} strokeWidth="2" opacity="0.5" />
        </svg>
      );
    case "cabinet":
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect x="35" y="15" width="150" height="130" rx="6" {...common} />
          <line x1="110" y1="15" x2="110" y2="145" stroke={stroke} strokeWidth="1.2" />
          <circle cx="100" cy="80" r="2.5" fill={stroke} />
          <circle cx="120" cy="80" r="2.5" fill={stroke} />
          <line x1="35" y1="145" x2="35" y2="155" stroke={stroke} strokeWidth="3" />
          <line x1="185" y1="145" x2="185" y2="155" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case "sofa":
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <rect x="20" y="80" width="180" height="45" rx="14" {...common} />
          <rect x="20" y="50" width="180" height="35" rx="14" fill={color} stroke={stroke} strokeWidth="1.4" opacity="0.95" />
          <rect x="20" y="80" width="35" height="45" rx="10" fill={color} stroke={stroke} strokeWidth="1.4" />
          <rect x="165" y="80" width="35" height="45" rx="10" fill={color} stroke={stroke} strokeWidth="1.4" />
          <line x1="30" y1="125" x2="30" y2="138" stroke={stroke} strokeWidth="3" />
          <line x1="190" y1="125" x2="190" y2="138" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case "chair":
    default:
      return (
        <svg viewBox="0 0 220 160" className={className}>
          <path d="M70 20 Q70 10 90 10 H130 Q150 10 150 20 V60 H70 Z" {...common} />
          <rect x="60" y="60" width="100" height="14" rx="4" fill={color} stroke={stroke} strokeWidth="1.4" />
          <line x1="70" y1="74" x2="65" y2="140" stroke={stroke} strokeWidth="4" />
          <line x1="150" y1="74" x2="155" y2="140" stroke={stroke} strokeWidth="4" />
          <line x1="80" y1="74" x2="78" y2="120" stroke={stroke} strokeWidth="3" />
          <line x1="140" y1="74" x2="142" y2="120" stroke={stroke} strokeWidth="3" />
        </svg>
      );
  }
}
