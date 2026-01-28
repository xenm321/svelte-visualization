import { mount } from 'svelte';
import './styles/index.css';
import App from './App.svelte';

const app = mount(App, {
  // biome-ignore lint/style/noNonNullAssertion: <app exists always>
  target: document.getElementById('app')!,
});

export default app;
