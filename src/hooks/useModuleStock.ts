import { useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { leadTimeEnglish, resolveAvailability, type LEDModuleSpec } from '../data/ledModules';
import { fill, useSectionText } from '../i18n/sectionText';
import { moduleText } from '../i18n/sections/modules';

/** Stock status for catalog modules, with admin overrides applied and lead time in the visitor's language. */
export function useModuleStock() {
  const { stockOverrides } = useApp();
  const m = useSectionText(moduleText);
  return useCallback((spec: LEDModuleSpec) => {
    const { availability, leadDays } = resolveAvailability(spec, stockOverrides);
    const [min, max] = leadDays;
    const leadText = availability === 'in_stock'
      ? max <= 2 ? m.lead.fast : fill(m.lead.stock, { min, max })
      : fill(m.lead.import, { min, max });
    return { availability, leadDays, leadText, leadEnglish: leadTimeEnglish(availability, leadDays), badge: m.badge[availability] };
  }, [stockOverrides, m]);
}
