import type { CategoryId } from './data'

type IconProps = { className?: string }

// Simple, consistent line icons drawn per category.
const paths: Record<CategoryId, React.ReactNode> = {
  clippers: (
    <>
      <rect x="7" y="9" width="10" height="11" rx="2" />
      <path d="M8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" />
      <path d="M9 4V2M12 4V2M15 4V2" />
      <path d="M7 13h10" />
    </>
  ),
  trimmers: (
    <>
      <rect x="9" y="8" width="6" height="12" rx="2" />
      <path d="M9 8V5a3 3 0 0 1 6 0v3" />
      <path d="M10 5h4" />
      <path d="M9 12h6" />
    </>
  ),
  shavers: (
    <>
      <rect x="6" y="4" width="12" height="6" rx="2" />
      <path d="M8 10v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-8" />
      <path d="M8 7h8" />
    </>
  ),
  dryers: (
    <>
      <path d="M4 6h9a4 4 0 0 1 0 8H4z" />
      <path d="M8 14v5a1 1 0 0 0 1 1h1" />
      <path d="M17 8h3M17 12h3" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.5 8 20 19M8.5 16 20 5" />
    </>
  ),
  capes: (
    <>
      <path d="M9 4l3 3 3-3" />
      <path d="M12 7l7 5-2 8H7l-2-8z" />
    </>
  ),
  blades: (
    <>
      <rect x="4" y="8" width="16" height="8" rx="1" />
      <path d="M4 12h16" />
      <path d="M8 8v8M12 8v8M16 8v8" />
    </>
  ),
  accessories: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
}

export function CategoryIcon({ id, className }: { id: CategoryId } & IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  )
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.15-1.7-.83-1.96-.93-.26-.1-.45-.14-.64.15-.19.28-.73.92-.9 1.11-.16.19-.33.21-.62.07-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.7-1.6-1.99-.17-.29-.02-.44.13-.59.13-.13.29-.34.43-.5.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.15-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.02 2.76 1.17 2.95c.14.19 2.02 3.08 4.9 4.32.68.29 1.21.47 1.63.6.68.22 1.31.19 1.8.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34z" />
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.77.46 3.43 1.27 4.88L2 22l5.25-1.38A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18.2c-1.6 0-3.09-.44-4.37-1.2l-.31-.18-3.11.82.83-3.03-.2-.32A8.13 8.13 0 0 1 3.8 12c0-4.52 3.68-8.2 8.2-8.2s8.2 3.68 8.2 8.2-3.68 8.2-8.2 8.2z" />
    </svg>
  )
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}
