import Pricing from './pages/Pricing.vue';
import { mount } from './mount';
import { carryUtmToAppLinks } from '@/data/links';

mount(Pricing);
carryUtmToAppLinks(window.location.search);
