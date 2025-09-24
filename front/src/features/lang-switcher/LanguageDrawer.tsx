import React from 'react';
import { useTranslation } from 'react-i18next';
import { availableLanguages } from '../../shared/config/i18n';
import { Button } from '../../shared/ui/Button';
import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '../../components/ui/drawer';

/**
 * Mobile-friendly language selector using a bottom drawer.
 * - Trigger: full-width button
 * - Drawer: sticky header with title and close button
 * - Content: scrollable list of languages
 */
export function LanguageDrawerButton({ className = '' }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const current = availableLanguages.find(l => l.code === i18n.language) || availableLanguages[0];

  const onSelect = (code: string) => {
    i18n.changeLanguage(code);
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" className={`w-full justify-between ${className}`} aria-label={t('languages.switchLanguage', 'Language')}>
          <span className="font-medium">{t('languages.switchLanguage', 'Language')}</span>
          <span className="text-muted-foreground">{current.nativeName}</span>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-[65vh] max-h-[80vh]">
        <div className="sticky top-0 z-[1] bg-background border-b border-border px-4 py-3 flex items-center justify-between">
          <DrawerTitle>{t('languages.switchLanguage', 'Language')}</DrawerTitle>
          <DrawerClose asChild>
            <button aria-label={t('navigation.close', 'Close')} className="p-2 rounded-md hover:bg-muted">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
            </button>
          </DrawerClose>
        </div>
        <div className="overflow-y-auto">
          <ul className="p-2">
            {availableLanguages.map(lang => (
              <li key={lang.code}>
                <DrawerClose asChild>
                  <button
                    onClick={() => onSelect(lang.code)}
                    className={`w-full text-left px-4 py-3 rounded-md flex items-center justify-between hover:bg-muted transition-colors ${lang.code === i18n.language ? 'bg-muted' : ''}`}
                    aria-current={lang.code === i18n.language ? 'true' : undefined}
                  >
                    <div>
                      <div className="font-medium">{lang.nativeName}</div>
                      <div className="text-xs text-muted-foreground">{lang.name}</div>
                    </div>
                    {lang.code === i18n.language && (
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
