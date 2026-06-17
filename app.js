// ===== FlowChat Shared App Logic =====

document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav burger (homepage)
  const burger = document.getElementById('navBurger');
  if(burger){
    burger.addEventListener('click', () => {
      const links = document.querySelector('.nav-links');
      const actions = document.querySelector('.nav-actions');
      if(links && actions){
        const showing = links.style.display === 'flex';
        links.style.display = showing ? 'none' : 'flex';
        actions.style.display = showing ? 'none' : 'flex';
        if(!showing){
          links.style.flexDirection = 'column';
          links.style.position = 'absolute';
          links.style.top = '56px';
          links.style.left = '0';
          links.style.right = '0';
          links.style.background = '#fff';
          links.style.padding = '16px 24px';
          links.style.borderBottom = '1px solid var(--border)';
        }
      }
    });
  }

  // Generic toggle switches on dashboard (flow on/off)
  document.querySelectorAll('[data-toggle]').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('on');
    });
  });
});
