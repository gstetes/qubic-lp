import Landing from './pages/Landing.vue';
import { mount } from './mount';
import { carryUtmToAppLinks } from '@/data/links';
import { trackVisit } from '@/lib/tracking';

mount(Landing);
carryUtmToAppLinks(window.location.search);
trackVisit();
