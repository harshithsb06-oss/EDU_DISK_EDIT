/** Full EduDisk wordmark (icon + text). Use on light chips or as-is (PNG has a white field). */
export function BrandLogo({ className = '', heightClass = 'h-9' }) {
  const baseUrl = import.meta.env.BASE_URL || './'
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`

  return (
    <img
      src={`${cleanBase}edudisk-logo.png?v=5`}
      alt="EduDisk"
      className={`${heightClass} w-auto max-w-full object-contain object-left ${className}`}
    />
  )
}
