"use strict";

{
  const atlas = window.examVisuals;
  const escapeMarkup = (value) => String(value).replace(/[&<>"]/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  })[char]);
  const boards = new Map(atlas.boards.map((board) => [board.id, board]));

  for (const container of document.querySelectorAll("[data-study-board]")) {
    const board = boards.get(container.dataset.studyBoard);
    if (!board) continue;

    const root = container.attachShadow({ mode: "open" });
    root.innerHTML = '<link rel="stylesheet" href="visual-guide/style.css">' +
      '<link rel="stylesheet" href="study-board.css">' +
      atlas.renderBoard(board, escapeMarkup);
    root.addEventListener("click", (event) => {
      const choice = event.target.closest("[data-lab-step]");
      if (choice) atlas.activate(choice, escapeMarkup);
    });
  }
}
