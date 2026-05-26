document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const footer = document.querySelector(".footer");

  if (header) {
    header.innerHTML = `
      <div class="header-content">
        <div class="logo">MyGit</div>

        <div class="nav">
          <a href="#">Home</a>
          <a href="#">Pull Requests</a>
          <a href="#">Issues</a>
          <a href="#">Marketplace</a>
        </div>

        <div class="user">
          <div class="avatar"></div>
        </div>
      </div>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <div class="footer-content">
        <p>© 2026 MyGit Clone</p>
        <div class="footer-links">
          <a href="#">About</a>
          <a href="#">Help</a>
          <a href="#">Terms</a>
        </div>
      </div>
    `;
  }
});