import PrimeVue from 'primevue/config';
import Card from 'primevue/card';

import 'primevue/resources/themes/lara-light-blue/theme.css';
import 'primevue/resources/primevue.min.css';
import 'primeicons/primeicons.css';

export function setupPrimeVue(app) {
  app.use(PrimeVue);

  // register components
  app.component('Card', Card);
}