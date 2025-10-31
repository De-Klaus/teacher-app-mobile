// 🎨 ЦВЕТОВАЯ ПАЛИТРА - Teacher App

export const Colors = {
  // Primary gradient colors
  primaryIndigo: '#6366f1',
  primaryPurple: '#8b5cf6',
  primaryDeep: '#4f46e5',

  // Secondary gradient colors
  secondaryGreen: '#10b981',
  secondaryLightGreen: '#34d399',
  secondaryDarkGreen: '#059669',

  // Accent colors
  accentPurple: '#a855f7',
  accentBlue: '#3b82f6',

  // Background colors
  bgDark1: '#0f1021',
  bgDark2: '#1a1c3c',
  bgDark3: '#0b1026',

  // Text colors
  textPrimary: '#e5e7eb',
  textSecondary: '#9ca3af',
  textDark: '#0b1026',

  // Glass effect colors
  glassBg: 'rgba(255, 255, 255, 0.1)',
  glassBorder: 'rgba(255, 255, 255, 0.2)',
  glassLight: 'rgba(255, 255, 255, 0.05)',

  // Status colors
  statusScheduled: '#6366f1',
  statusInProgress: '#f59e0b',
  statusCompleted: '#10b981',
  statusCancelled: '#ef4444',
  statusActive: '#10b981',

  // Gradients
  gradients: {
    primary: ['#6366f1', '#10b981'] as const,
    background: ['#0f1021', '#1a1c3c', '#0b1026'] as const,
    glass: ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)'] as const,
    button: ['#6366f1', '#10b981'] as const,
  },
};

