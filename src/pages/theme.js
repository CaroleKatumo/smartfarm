// Shared design tokens — import in every screen
export const T = {
  brand: '#166534',
  brandLight: '#dcfce7',
  brandMid: '#16a34a',
  brandText: '#14532d',

  surface: '#ffffff',
  bg: '#f5f5f4',
  surfaceHover: '#fafaf9',

  border: '#e7e5e4',
  borderMid: '#d6d3d1',

  text: '#1c1917',
  muted: '#78716c',
  hint: '#a8a29e',

  danger: '#dc2626',
  dangerBg: '#fef2f2',
  dangerBorder: '#fecaca',
  dangerText: '#991b1b',

  warn: '#d97706',
  warnBg: '#fffbeb',
  warnBorder: '#fde68a',
  warnText: '#92400e',

  success: '#16a34a',
  successBg: '#f0fdf4',
  successBorder: '#bbf7d0',
  successText: '#166534',

  radius: 8,
  radiusLg: 12,
  radiusXl: 16,
}

export const card = {
  background: T.surface,
  border: `1px solid ${T.border}`,
  borderRadius: T.radiusLg,
  padding: '1.25rem',
}

export const badge = (type = 'success') => {
  const map = {
    success: { background: T.successBg, color: T.successText, border: `1px solid ${T.successBorder}` },
    warn: { background: T.warnBg, color: T.warnText, border: `1px solid ${T.warnBorder}` },
    danger: { background: T.dangerBg, color: T.dangerText, border: `1px solid ${T.dangerBorder}` },
    neutral: { background: T.bg, color: T.muted, border: `1px solid ${T.border}` },
  }
  return {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 99,
    ...(map[type] || map.neutral),
  }
}