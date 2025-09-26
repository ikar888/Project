// let btn = document.getElementById("downloadBtn");
// btn.addEventListener("click", function() {
//     window.location.href = "resume/resume.pdf";
// });

//const formInpts = document.querySelectorAll(".floating-contact-form .form-container .form-input");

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

const contactIcon = document.querySelector(".floating-contact-form .contact-icon");
const formContainer = document.querySelector(".floating-contact-form .form-container");

contactIcon.addEventListener("click", () => {
  formContainer.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", function () {
  const contactLink = document.getElementById("contact-link");
  contactLink.addEventListener("click", function (event) {
    event.preventDefault();
    contactIcon.click();
  });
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

  window.location.href = mailtoLink;
});

