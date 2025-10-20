function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function openModal(img) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  modalImg.src = img.src;
  modal.classList.add("active");
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
}
