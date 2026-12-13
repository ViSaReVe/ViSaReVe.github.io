(() => {
  document.querySelectorAll('.prose table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Scrollable data table');
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
})();
