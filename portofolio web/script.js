function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.classList.remove('active'));

  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  document.querySelectorAll("nav.sidebar ul li a").forEach(a => a.classList.remove("active"));
  const activeLink = Array.from(document.querySelectorAll("nav.sidebar ul li a"))
    .find(a => a.getAttribute("onclick").includes(pageId));
  if (activeLink) activeLink.classList.add("active");

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
