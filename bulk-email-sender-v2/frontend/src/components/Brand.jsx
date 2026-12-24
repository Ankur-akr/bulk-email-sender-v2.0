const sizes = {
  login: 'h-11 w-11 ring-1 ring-white/25',
  sidebar: 'h-9 w-9',
  header: 'h-8 w-8',
}

// Keep the name as live text so it stays sharp at every viewport size.
export default function Brand({ variant = 'header' }) {
  const hero = variant === 'login'
  return (
    <span className="inline-flex min-w-0 shrink-0 items-center gap-2.5">
      <img src="/brand.svg" alt="" width="36" height="36"
        className={`shrink-0 rounded-[24%] ${sizes[variant]}`} />
      <span className={`font-bold tracking-tight ${hero ? 'text-xl' : 'text-sm sm:text-base'}`}>
        Bulk Email <span className={hero ? '' : 'block leading-4'}>Sender <span
          className={hero ? 'text-indigo-200' : 'text-indigo-600'}>Pro</span></span>
      </span>
    </span>
  )
}
