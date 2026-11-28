
document.addEventListener("DOMContentLoaded", function () {
  const loginButton = document.querySelector(".login button");

  if (loginButton) {
    loginButton.addEventListener("click", function () {
      alert(
        "Keniya Family Finance Manager\n\nLogin පහසුකම ඉදිරියේදී Firebase සමඟ සම්බන්ධ කරමු."
      );
    });
  }

  console.log("Keniya Family Finance Manager loaded.");
});
