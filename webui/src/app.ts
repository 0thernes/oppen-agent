import { initUI } from './ui.js';
import { initConfig } from './config.js';
import { initGenerator } from './generator.js';
import { initHarnesses } from './harness.js';
import { initPrompts } from './prompt.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('OppenAgent WebUI initializing...');
  
  // Initialize state and components
  const config = initConfig();
  const harnesses = initHarnesses();
  const generator = initGenerator(config, harnesses);
  const prompts = initPrompts(config);
  
  // Initialize UI (event listeners, DOM updates)
  initUI(config, harnesses, generator, prompts);
  
  console.log('OppenAgent WebUI ready.');
});
