document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const section = document.querySelector(this.getAttribute("href"));
    if(section) section.scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if(!name || !email || !message) {
    alert("Please fill all fields.");
    return;
  }

  alert(`✅ Thanks ${name}! Your message has been sent. I will reply to ${email} soon.`);
  this.reset();
});