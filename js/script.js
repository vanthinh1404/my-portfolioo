document.addEventListener("DOMContentLoaded", () => {
  console.log("Website portfolio đã load thành công!");

  // Chỉ alert ở trang chủ cho đỡ phiền
  const path = window.location.pathname;
  const isHome = path.endsWith("index.html") || path === "/" || path.endsWith("/my-portfolio/");
  if (isHome) {
    alert("Chào mừng bạn đến với portfolio thật trên Internet của mình!");
  }

  // Form liên hệ (demo)
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      alert(
        `✅ Đã nhận thông tin!\n\nHọ tên: ${name}\nEmail: ${email}\nNội dung: ${message}\n\n(Form demo - chưa gửi lên server)`
      );

      form.reset();
    });
  }
});
