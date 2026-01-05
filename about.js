document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll(".stars span");
  const feedbackButton = document.querySelector(".feedback-form button");
  const feedbackTextarea = document.querySelector(".feedback-form textarea");

  let selectedRating = 0;


  stars.forEach(star => {
    star.addEventListener("click", () => {
      selectedRating = parseInt(star.getAttribute("data-value"));
      highlightStars(selectedRating);
    });
  });

  function highlightStars(rating) {
    stars.forEach(star => {
      if (parseInt(star.getAttribute("data-value")) <= rating) {
        star.classList.add("selected");
      } else {
        star.classList.remove("selected");
      }
    });
  }


  feedbackButton.addEventListener("click", () => {
    const feedbackText = feedbackTextarea.value.trim();

    if (selectedRating === 0) {
      alert("Please select a rating before submitting your feedback.");
      return;
    }

    if (feedbackText === "") {
      alert("Please enter your feedback.");
      return;
    }

    alert(`Thank you for your feedback!\nRating: ${selectedRating} stars\nFeedback: ${feedbackText}`);

    feedbackTextarea.value = "";
    stars.forEach(star => star.classList.remove("selected"));
    selectedRating = 0;
  });
});
