import { useThemeStore } from '../stores/theme.state.ts'

export default function ThemeToggle() {
  const isDark = useThemeStore((state) => state.theme === 'dark')
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  return (
    <button
      type="button"
      aria-pressed={isDark}
      onClick={toggleTheme}
      className="shrink-0 cursor-pointer rounded-md border border-line-strong px-2.5 py-1 text-meta text-ink transition-colors hover:bg-tag focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      Dark mode
    </button>
  )
}
