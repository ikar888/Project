try {
document.getElementById("downloadBtn").addEventListener("click", function () {
  const link = document.createElement("a");
  link.href = "resume/resume.pdf";
  link.download = "resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
}catch {}

document.querySelector(".floating-contact-form .contact-icon").addEventListener("click", () => {
  document.querySelector(".floating-contact-form .form-container").classList.toggle("active");
});

document.getElementById("contact-link").addEventListener("click", function (event) {
  event.preventDefault();
  document.querySelector(".floating-contact-form .contact-icon").click();
});

document.getElementById("sendBtn").addEventListener('click', function (e) {
  const recipient = "ikar.888@gmail.com";
  const subject = "Hello I saw your portfolio";
  const name = document.getElementById('name').value;
  const message = document.getElementById('message').value;

  const body = `Hello Ryan,\n\n${message}\n\n${name}`;
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  const mailtoLink = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
  document.getElementById('name').value="";
  document.getElementById('message').value="";
  document.querySelector(".floating-contact-form .contact-icon").click();
  window.location.href = mailtoLink;
});

