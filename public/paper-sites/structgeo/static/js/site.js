const figureDialog = document.querySelector('.structgeo-figure-dialog');

if (typeof figureDialog.showModal === 'function') {
  const dialogImage = figureDialog.querySelector('img');
  const dialogCaption = figureDialog.querySelector('figcaption');

  document.querySelectorAll('[data-enlarge]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      dialogImage.src = link.href;
      dialogImage.alt = link.querySelector('img').alt;
      dialogCaption.textContent = link.closest('figure').querySelector('figcaption').textContent;
      figureDialog.showModal();
    });
  });

  figureDialog.addEventListener('click', (event) => {
    if (event.target !== figureDialog) return;

    const bounds = figureDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      figureDialog.close();
    }
  });
}

const copyButton = document.querySelector('#copy-bibtex');
const citation = document.querySelector('#bibtex');
const copyStatus = document.querySelector('#copy-status');

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyStatus.textContent = 'Copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Selected. Use your device’s copy command.';
  }
});
