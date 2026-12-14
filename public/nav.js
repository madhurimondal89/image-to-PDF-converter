document.addEventListener('DOMContentLoaded', () => {
    const toolsDropdown = document.getElementById('tools-dropdown');
    const toolsDropdownBtn = document.getElementById('tools-dropdown-btn');
    if (!toolsDropdown || !toolsDropdownBtn) return;

    toolsDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = toolsDropdown.classList.toggle('open');
        toolsDropdownBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
        if (!toolsDropdown.contains(e.target)) {
            toolsDropdown.classList.remove('open');
            toolsDropdownBtn.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && toolsDropdown.classList.contains('open')) {
            toolsDropdown.classList.remove('open');
            toolsDropdownBtn.setAttribute('aria-expanded', 'false');
        }
    });
});
