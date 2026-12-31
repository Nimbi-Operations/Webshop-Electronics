// Alles van de stijl Elektronica dat de winkel gebruikt, in één apart bestand (laden via front/stijlen.js).
import { elektronicaCss, elektronicaVorm } from './elektronicaCss';
import { nieuweVorm } from './vorm';

export { ElektronicaAnnouncement, ElektronicaHeader, ElektronicaFooter, ElektronicaCategoryNav } from './ElektronicaChrome';
export { ElektronicaProductGrid } from './ElektronicaCards';
export { ElektronicaProductView } from './ElektronicaProduct';
export { renderElektronicaSection } from './ElektronicaSections';
export { elekFilters } from './elektronicaKit';
export const css = (scope, layout) => elektronicaCss(scope, nieuweVorm(layout)) + (nieuweVorm(layout) ? elektronicaVorm(scope) : '');
export { variantKind as keuzeNaam } from './elektronicaKit';
