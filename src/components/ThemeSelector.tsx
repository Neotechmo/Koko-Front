import { useEffect, useState } from 'react';
import { LaptopMinimal, MoonStar, SunMedium } from 'lucide-react';
import { useTheme } from 'next-themes';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { type Language, translations } from '../utils/translations';

interface ThemeSelectorProps {
  language: Language;
}

type ThemeMode = 'system' | 'light' | 'dark';

const themeIcons = {
  system: LaptopMinimal,
  light: SunMedium,
  dark: MoonStar,
} satisfies Record<ThemeMode, React.ComponentType<{ className?: string }>>;

export function ThemeSelector({ language }: ThemeSelectorProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const t = translations[language];

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedTheme = (mounted ? theme : 'system') as ThemeMode;
  const visualTheme = (mounted ? (theme === 'system' ? resolvedTheme : theme) : 'light') as 'light' | 'dark';
  const ActiveIcon = themeIcons[selectedTheme];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          className="rounded-xl border px-3 py-2"
          style={{
            background: 'var(--app-header-chip-bg)',
            borderColor: 'var(--app-header-chip-border)',
            color: 'var(--app-header-text)',
          }}
        >
          <ActiveIcon className="size-4" />
          <span className="hidden md:inline">
            {selectedTheme === 'system'
              ? t.theme.system
              : selectedTheme === 'light'
                ? t.theme.light
                : t.theme.dark}
          </span>
          <span className="md:hidden">
            {visualTheme === 'dark' ? <MoonStar className="size-4" /> : <SunMedium className="size-4" />}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 rounded-2xl border" sideOffset={8}>
        <DropdownMenuRadioGroup value={selectedTheme} onValueChange={(value) => setTheme(value as ThemeMode)}>
          <DropdownMenuRadioItem value="system" className="rounded-xl py-2.5">
            <LaptopMinimal className="size-4" />
            {t.theme.useSystem}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="light" className="rounded-xl py-2.5">
            <SunMedium className="size-4" />
            {t.theme.lightMode}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark" className="rounded-xl py-2.5">
            <MoonStar className="size-4" />
            {t.theme.darkMode}
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
