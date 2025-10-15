const contextMenu = document.querySelector(
  '[data-test-id="desktop-context-menu"]',
);

const lugiaDownloadButton = [
  document.createElement("div"),
  document.createElement("div"),
  document.createElement("a"),
];

// *If I get jumpscared, YOUUUUU get jumpscared* - De Morgan's Theorem
// So like, how come the million dollar corporation can't afford css hover effects...?
lugiaDownloadButton[0].addEventListener("mouseover", () => {
  lugiaDownloadButton[0].style = "background-color: hsla(0, 0%, 0%, 0.05);";
});

lugiaDownloadButton[0].addEventListener("mouseout", () => {
  lugiaDownloadButton[0].style = "";
});

lugiaDownloadButton[2].innerText = "Watashi wa Downloadu~";

let stylesApplied;

const applyContextMenuStyles = (index, node) => {
  if (!lugiaDownloadButton[index]) return;
  const contextMenuButton = node.firstChild;

  lugiaDownloadButton[index].className = contextMenuButton.className;
  lugiaDownloadButton[index].style = contextMenuButton.style;
  lugiaDownloadButton[index].role = contextMenuButton.role;

  if (index !== 0) {
    lugiaDownloadButton[index - 1].appendChild(lugiaDownloadButton[index]);
  }

  applyContextMenuStyles(index + 1, contextMenuButton);
};

const handleContextMenu = (records) => {
  for (const record of records) {
    for (const node of record.addedNodes) {
      const attributeId = node.getAttribute("data-test-id");
      if (attributeId !== "desktop-context-menu") continue;

      // You can afford? Are your bills affected?
      if (!stylesApplied) {
        applyContextMenuStyles(0, node);
        const image = document.querySelector('[elementtiming="closeupImage"]');
        lugiaDownloadButton[2].href = image.src;
        lugiaDownloadButton[2].download = true;

        // Congratulations, your bills are no longer affected, you are now one
        // of my elite employees!
        stylesApplied = true;
      }

      node.appendChild(lugiaDownloadButton[0]);
    }
  }
};

const observerOptions = {
  childList: true,
  subtree: true,
};

const observer = new MutationObserver(handleContextMenu);
observer.observe(document.body, observerOptions);
