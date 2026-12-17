import './styles.css';
import { initPwa } from './pwa';
import { render } from './ui/render';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Missing #app root element');
}

render(app);
initPwa();
