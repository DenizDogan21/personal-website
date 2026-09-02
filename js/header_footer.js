document.addEventListener("DOMContentLoaded", function () {
  console.log("🔧 header_footer.js çalıştı.");

  const currentPath = window.location.pathname;
  let pathPrefix = "";

  if (currentPath.includes("/project_pages/") || currentPath.includes("/pages/")) {
    pathPrefix = "../";
  } else {
    pathPrefix = "";
  }

  console.log("📄 Geçerli path:", currentPath);
  console.log("📁 Path prefix:", pathPrefix);

  const headerHtml = `
  <div class="topbar">
    <div class="wrapper target">
      <div class="center">
        <a href="${pathPrefix}index.html">HOME</a>
        <a href="${pathPrefix}pages/about.html">ABOUT</a>
        <a href="${pathPrefix}pages/projects.html">PROJECTS</a>
        <a href="${pathPrefix}pages/contact.html">CONTACT</a>
      </div>
    </div>
  </div>
  `;

  const footerHtml = `
  <footer>
    <p>&copy; 2026 Deniz Doğan. All rights reserved.</p>
  </footer>
  `;

  const headerElem = document.getElementById("header");
  const footerElem = document.getElementById("footer");

  if (headerElem) {
    console.log("✅ #header bulundu, içerik ekleniyor.");
    headerElem.innerHTML = headerHtml;
  } else {
    console.warn("⚠️ #header bulunamadı!");
  }

  if (footerElem) {
    console.log("✅ #footer bulundu, içerik ekleniyor.");
    footerElem.innerHTML = footerHtml;
  } else {
    console.warn("⚠️ #footer bulunamadı!");
  }

  // Menü animasyonu
  setTimeout(() => {
    const topbarWrapper = document.querySelector(".topbar .wrapper");
    if (topbarWrapper) {
      topbarWrapper.classList.add("active");
      console.log("✅ .topbar .wrapper -> active sınıfı eklendi.");
    } else {
      console.warn("⚠️ .topbar .wrapper bulunamadı!");
    }
  }, 100);
});
