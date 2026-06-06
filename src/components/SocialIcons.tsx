import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Mail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const Twitter = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const Github = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

interface SocialIconsProps {
  className?: string;
  variant?: 'hero' | 'cta';
}

export default function SocialIcons({ className, variant = 'hero' }: SocialIconsProps) {
  const icons = [Mail, Twitter, Github];

  if (variant === 'cta') {
    return (
      <div className={cn("liquid-glass flex flex-col items-center justify-center rounded-[0.5rem] sm:rounded-[1.25rem]", className)}>
        {icons.map((Icon, idx) => (
          <a
            key={idx}
            href="#"
            className={cn(
              "flex items-center justify-center hover:bg-white/10 transition-colors w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] h-[14vw] sm:h-[14.375rem] md:h-[10.78125rem] lg:h-[16.77rem]",
              idx !== icons.length - 1 && "border-b border-white/10"
            )}
          >
            <Icon className="w-6 h-6 sm:w-10 sm:h-10 text-cream" />
          </a>
        ))}
      </div>
    );
  }

  // Hero variant
  return (
    <div className={cn("flex", className)}>
      {icons.map((Icon, idx) => (
        <a
          key={idx}
          href="#"
          className="flex items-center justify-center w-[56px] h-[56px] liquid-glass rounded-[1rem] hover:bg-white/10 transition-colors"
        >
          <Icon className="w-[20px] h-[20px] text-cream" />
        </a>
      ))}
    </div>
  );
}
