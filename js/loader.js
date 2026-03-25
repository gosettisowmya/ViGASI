/**
 * js/loader.js
 * Fetches each HTML component and injects it into the corresponding placeholder div.
 * Called before main.js so all DOM is ready for event binding.
 */

const components = [
  { id: 'navbar-placeholder',     path: 'components/navbar.html' },
  { id: 'hero-placeholder',       path: 'components/hero.html' },
  { id: 'about-placeholder',      path: 'components/about.html' },
  { id: 'values-placeholder',     path: 'components/values.html' },
  { id: 'timeline-placeholder',   path: 'components/timeline.html' },
  { id: 'leadership-placeholder', path: 'components/leadership.html' },
  { id: 'cta-placeholder',        path: 'components/cta.html' },
  { id: 'footer-placeholder',     path: 'components/footer.html' },
];

async function loadComponent(placeholderId, componentPath) {
  try {
    const response = await fetch(componentPath);
    if (!response.ok) {
      throw new Error(`Failed to load ${componentPath}: ${response.status} ${response.statusText}`);
    }
    const html = await response.text();
    const placeholder = document.getElementById(placeholderId);
    if (placeholder) {
      placeholder.outerHTML = html;
    } else {
      console.warn(`Placeholder #${placeholderId} not found in DOM.`);
    }
  } catch (err) {
    console.error(err);
  }
}

async function loadAllComponents() {
  // Load sequentially to preserve DOM order and avoid race conditions
  for (const { id, path } of components) {
    await loadComponent(id, path);
  }

  // All components are in the DOM — initialise interactivity
  if (typeof initApp === 'function') {
    initApp();
  }
}

// Kick off immediately when this script runs
loadAllComponents();
