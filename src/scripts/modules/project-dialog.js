for (const card of document.querySelectorAll("[data-project-dialog]")) {
  const dialog = document.getElementById(card.dataset.projectDialog);

  card.addEventListener("click", () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  dialog.addEventListener("close", () => card.focus());
}
