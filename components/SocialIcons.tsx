type IconProps = { size?: number; className?: string };

export function FacebookIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.79c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.58v1.9h2.78l-.45 2.91h-2.33V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.5-3.5h-3.2v13.3a2.6 2.6 0 1 1-1.84-2.49V9.9a5.92 5.92 0 0 0 1.84-.3v3.36a5.86 5.86 0 0 0-1.84-.3A5.9 5.9 0 1 0 13.9 18.5V9.45a7.5 7.5 0 0 0 4.4 1.4V7.6a4.28 4.28 0 0 1-1.7-1.78z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.06-1.33A10 10 0 1 0 12 2Zm5.62 14.18c-.24.67-1.4 1.28-1.93 1.33-.49.05-.94.24-3.18-.66-2.69-1.07-4.42-3.78-4.55-3.95-.13-.18-1.08-1.44-1.08-2.75 0-1.3.68-1.94.92-2.2.24-.27.53-.33.7-.33h.5c.16 0 .38-.06.59.45.24.58.81 2 .88 2.14.07.15.12.32.02.51-.1.2-.16.32-.31.49-.16.18-.33.4-.47.54-.16.16-.32.33-.14.65.18.33.82 1.36 1.77 2.2 1.21 1.08 2.24 1.42 2.6 1.58.27.12.43.1.6-.06.2-.2.78-.86 1-1.16.2-.3.4-.25.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.13.07.71-.17 1.38Z" />
    </svg>
  );
}
