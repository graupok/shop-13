import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../core/hooks';
import { Button } from '../../shared/ui/Button';
import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '../../components/ui/drawer';
import { CurrencyFlag } from '../../shared/ui/FlagIcons';
import { changeCurrency, fetchExchangeRates, selectCurrencies, selectCurrencyLoading, selectSelectedCurrency } from './currencySlice';
import { CurrencyUtils } from '../../shared/lib/currency';

/**
 * Mobile-friendly currency selector using a bottom drawer.
 */
export function CurrencyDrawerButton({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const currencies = useAppSelector(selectCurrencies);
  const selected = useAppSelector(selectSelectedCurrency);
  const loading = useAppSelector(selectCurrencyLoading);
  const active = CurrencyUtils.getActiveCurrencies(currencies);

  const onSelect = async (code: string) => {
    await dispatch(changeCurrency(code));
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" className={`w-full justify-between ${className}`} aria-label={t('currency.label', 'Currency')} disabled={loading}>
          <span className="font-medium">{t('currency.label', 'Currency')}</span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <CurrencyFlag currencyCode={selected.code} size={16} />
            <span>{selected.code}</span>
          </span>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-[65vh] max-h-[80vh]">
        <div className="sticky top-0 z-[1] bg-background border-b border-border px-4 py-3 flex items-center justify-between">
          <DrawerTitle>{t('currency.selectCurrency', 'Select Currency')}</DrawerTitle>
          <div className="flex items-center gap-1">
            <button onClick={() => dispatch(fetchExchangeRates())} className="p-2 rounded-md hover:bg-muted" aria-label={t('currency.refreshRates', 'Refresh')}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 4v6h-6"/><path d="M20.49 9A9 9 0 1 0 6 21.54"/></svg>
            </button>
            <DrawerClose asChild>
              <button aria-label={t('navigation.close', 'Close')} className="p-2 rounded-md hover:bg-muted">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
              </button>
            </DrawerClose>
          </div>
        </div>
        <div className="overflow-y-auto">
          <ul className="p-2">
            {active.map(cur => (
              <li key={cur.code}>
                <DrawerClose asChild>
                  <button
                    onClick={() => onSelect(cur.code)}
                    className={`w-full text-left px-4 py-3 rounded-md flex items-center justify-between hover:bg-muted transition-colors ${cur.code === selected.code ? 'bg-muted' : ''}`}
                    aria-current={cur.code === selected.code ? 'true' : undefined}
                  >
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currencyCode={cur.code} size={20} />
                      <div>
                        <div className="font-medium">{cur.code}</div>
                        <div className="text-xs text-muted-foreground">{cur.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{cur.symbol}</div>
                      <div className="text-xs text-muted-foreground">1 USD = {cur.rate.toFixed(cur.code === 'JPY' ? 0 : 2)} {cur.code}</div>
                    </div>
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
