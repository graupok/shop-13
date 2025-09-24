import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../shared/themes/ThemeProvider';
import { Button } from '../../shared/ui/Button';
import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '../../components/ui/drawer';

/**
 * Mobile-friendly theme selector using a bottom drawer.
 */
export function ThemeDrawerButton({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  const { currentTheme, themes, setTheme } = useTheme();
  const current = themes.find(th => th.id === currentTheme) || themes[0];

  const onSelect = (id: string) => setTheme(id);

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" className={`w-full justify-between ${className}`} aria-label={t('themes.switchTheme', 'Theme')}>
          <span className="font-medium">{t('themes.switchTheme', 'Theme')}</span>
          <span className="text-muted-foreground">{current.name}</span>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-[60vh] max-h-[80vh]">
        <div className="sticky top-0 z-[1] bg-background border-b border-border px-4 py-3 flex items-center justify-between">
          <DrawerTitle>{t('themes.switchTheme', 'Theme')}</DrawerTitle>
          <DrawerClose asChild>
            <button aria-label={t('navigation.close', 'Close')} className="p-2 rounded-md hover:bg-muted">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
            </button>
          </DrawerClose>
        </div>
        <div className="overflow-y-auto">
          <ul className="p-2">
            {themes.map(theme => (
              <li key={theme.id}>
                <DrawerClose asChild>
                  <button
                    onClick={() => onSelect(theme.id)}
                    className={`w-full text-left px-4 py-3 rounded-md flex items-center justify-between hover:bg-muted transition-colors ${theme.id === currentTheme ? 'bg-muted' : ''}`}
                    aria-current={theme.id === currentTheme ? 'true' : undefined}
                  >
                    <div>
                      <div className="font-medium">{theme.name}</div>
                      {theme.description && (
                        <div className="text-xs text-muted-foreground">{theme.description}</div>
                      )}
                    </div>
                    {theme.id === currentTheme && (
                      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    )}
                  </button>
                </DrawerClose>
              </li>
            ))}
          </ul>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
