// Close the Bootstrap mobile navigation after choosing a section.
document.querySelectorAll('#nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const nav = document.querySelector('#nav');
    if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  });
});