type IconName = 'linkedin' | 'arrow' | 'diagonal' | 'github' | 'sun' | 'moon' | 'menu' | 'close' | 'mail' | 'check' | 'copy' | 'code' | 'spark' | 'down' | 'search'

const paths: Record<IconName, string> = {
  linkedin: 'M3 9h4v12H3zM7 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 9h3.6v1.7C17 7.2 21 9 21 13v8h-3.7v-7a1.4 1.4 0 0 0-2.8 0v7H11z',
  search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M6 6h12v12',
  github: 'M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.9c0-1.1-.4-1.8-.8-2.2 2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.1 5.5 2.4 5.5 2.4a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4 9c0 4.8 3 5.9 5.8 6.2-.4.4-.8 1.2-.8 2.2v3.9',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  moon: 'M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M6 18 18 6',
  mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
  check: 'm5 12 4 4L19 6',
  copy: 'M9 9h12v12H9ZM15 9V3H3v12h6',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  spark: 'm12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z',
  down: 'M12 3v18m-6-6 6 6 6-6',
}

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`icon ${className}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
