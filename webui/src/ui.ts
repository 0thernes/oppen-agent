import type { SwarmConfig } from './config.js';
import type { AgentHarness } from './harness.js';

export function initUI(config: SwarmConfig, harnesses: AgentHarness[], generator: any, prompts: any) {
  const qGrid = document.getElementById('quadrant-visualizer');
  const hGrid = document.getElementById('harness-grid');
  
  // Navigation
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', (e) => {
      const target = (e.currentTarget as HTMLElement).dataset.target;
      if (!target) return;
      
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      (e.currentTarget as HTMLElement).classList.add('active');
      
      document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
      document.getElementById(target)?.classList.add('active');
      
      const title = document.getElementById('current-section-title');
      if (title) title.textContent = (e.currentTarget as HTMLElement).textContent?.trim() || '';

      // Accessibility focus management
      document.getElementById(target)?.focus();
    });
  });

  // Toast Notification System
  function showToast(message: string, type: 'success' | 'error' = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
      <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-hiding');
      toast.addEventListener('animationend', () => toast.remove());
    }, 3000);
  }

  // Harness Catalog
  function renderHarnesses(filter = 'all') {
    if (!hGrid) return;
    hGrid.innerHTML = '';
    
    harnesses.filter(h => filter === 'all' || h.type === filter).forEach(h => {
      const card = document.createElement('div');
      card.className = `card harness-card ${config.defaultHarness === h.id ? 'selected' : ''}`;
      card.innerHTML = `
        <div class="harness-header">
          <div class="harness-name">${h.name}</div>
          <div class="harness-provider">${h.provider}</div>
        </div>
        <div class="harness-desc">${h.description}</div>
        <div class="harness-meta">
          ${h.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
        </div>
      `;
      card.addEventListener('click', () => {
        config.defaultHarness = h.id;
        renderHarnesses(filter);
        renderVisualizer();
      });
      hGrid.appendChild(card);
    });
  }

  document.querySelectorAll('#harness-tabs .tab-item').forEach(el => {
    el.addEventListener('click', (e) => {
      document.querySelectorAll('#harness-tabs .tab-item').forEach(t => t.classList.remove('active'));
      (e.currentTarget as HTMLElement).classList.add('active');
      renderHarnesses((e.currentTarget as HTMLElement).dataset.filter);
    });
  });

  // Visualizer
  function renderVisualizer() {
    if (!qGrid) return;
    qGrid.innerHTML = '';
    
    for (let i = 1; i <= config.windows; i++) {
      const cell = document.createElement('div');
      cell.className = 'quadrant-cell';
      if (config.overrides[i]) cell.classList.add('active');
      
      const override = config.overrides[i];
      const activeHarness = harnesses.find(h => h.id === (override?.harness || config.defaultHarness));
      
      cell.innerHTML = `
        <div class="q-label">Window ${i}</div>
        <div class="q-tabs">${config.tabsPerWindow} Tabs</div>
        <div class="q-agent">${activeHarness?.name || 'Agent'}</div>
        ${override ? '<div class="mt-2 tag tag-green">Customized</div>' : ''}
      `;
      
      cell.addEventListener('click', () => openOverrideModal(i));
      qGrid.appendChild(cell);
    }
    
    document.getElementById('stat-windows')!.textContent = config.windows.toString();
    document.getElementById('stat-tabs')!.textContent = config.tabsPerWindow.toString();
    document.getElementById('stat-total-agents')!.textContent = (config.windows * config.tabsPerWindow).toString();
  }

  // Modal logic
  let currentWindowModal = 0;
  const modal = document.getElementById('override-modal');
  
  function openOverrideModal(win: number) {
    currentWindowModal = win;
    const title = document.getElementById('override-modal-title');
    if (title) title.textContent = `Window ${win} Configuration`;
    
    const override = config.overrides[win] || {};
    (document.getElementById('override-harness') as HTMLSelectElement).value = override.harness || '';
    (document.getElementById('override-workspace') as HTMLInputElement).value = override.workspace || '';
    (document.getElementById('override-prompt') as HTMLTextAreaElement).value = override.prompt || '';
    
    modal?.classList.remove('hidden');
  }

  document.getElementById('btn-close-modal')?.addEventListener('click', () => {
    modal?.classList.add('hidden');
  });

  document.getElementById('btn-save-override')?.addEventListener('click', () => {
    const harness = (document.getElementById('override-harness') as HTMLSelectElement).value;
    const workspace = (document.getElementById('override-workspace') as HTMLInputElement).value;
    const prompt = (document.getElementById('override-prompt') as HTMLTextAreaElement).value;
    
    if (!harness && !workspace && !prompt) {
      delete config.overrides[currentWindowModal];
      showToast(`Removed overrides for Window ${currentWindowModal}`, 'success');
    } else {
      config.overrides[currentWindowModal] = {
        ...(harness ? { harness } : {}),
        ...(workspace ? { workspace } : {}),
        ...(prompt ? { prompt } : {})
      };
      showToast(`Saved overrides for Window ${currentWindowModal}`, 'success');
    }
    
    modal?.classList.add('hidden');
    renderVisualizer();
  });

  // Inputs
  document.getElementById('input-windows')?.addEventListener('change', (e) => {
    config.windows = Math.min(4, Math.max(1, parseInt((e.target as HTMLInputElement).value) || 4));
    (e.target as HTMLInputElement).value = config.windows.toString();
    renderVisualizer();
  });

  document.getElementById('input-tabs')?.addEventListener('change', (e) => {
    config.tabsPerWindow = Math.min(20, Math.max(1, parseInt((e.target as HTMLInputElement).value) || 10));
    (e.target as HTMLInputElement).value = config.tabsPerWindow.toString();
    renderVisualizer();
  });

  document.getElementById('input-workspace')?.addEventListener('change', (e) => {
    config.workspace = (e.target as HTMLInputElement).value;
  });

  // Prompt Templates
  const sysPrompt = document.getElementById('input-system-prompt') as HTMLTextAreaElement;
  sysPrompt?.addEventListener('change', (e) => {
    config.systemPrompt = (e.target as HTMLTextAreaElement).value;
  });

  ['backend', 'frontend', 'security'].forEach(t => {
    document.getElementById(`btn-template-${t}`)?.addEventListener('click', () => {
      sysPrompt.value = prompts.applyTemplate(t);
    });
  });

  // Generation
  document.getElementById('btn-generate-all')?.addEventListener('click', () => {
    document.querySelector('[data-target="section-preview"]')?.dispatchEvent(new Event('click'));
    updatePreview('powershell');
  });

  document.querySelectorAll('#preview-tabs .tab-item').forEach(el => {
    el.addEventListener('click', (e) => {
      document.querySelectorAll('#preview-tabs .tab-item').forEach(t => t.classList.remove('active'));
      const btn = e.currentTarget as HTMLElement;
      btn.classList.add('active');
      const lang = btn.dataset.lang || 'powershell';
      updatePreview(lang);
    });
  });

  function updatePreview(lang: string) {
    const codeEl = document.getElementById('code-output');
    const labelEl = document.getElementById('preview-lang-label');
    if (!codeEl || !labelEl) return;
    
    labelEl.textContent = lang.toUpperCase();
    codeEl.textContent = generator.generateScript(lang);
  }

  // Copy Code
  document.getElementById('btn-copy-code')?.addEventListener('click', () => {
    const codeEl = document.getElementById('code-output');
    if (!codeEl) return;
    
    navigator.clipboard.writeText(codeEl.textContent || '')
      .then(() => showToast('Copied to clipboard!', 'success'))
      .catch(() => showToast('Failed to copy', 'error'));
  });

  // Initial render
  renderHarnesses();
  renderVisualizer();
}
