// Mobile and tablet menu: a native <dialog> opened with showModal(), which
// traps focus, closes on Escape and returns focus to the menu button.
// This script adds the button, closing from the × or a click on the dimmed
// page, and closing when the screen widens to the desktop layout.
const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeButton = document.querySelector<HTMLButtonElement>('[data-menu-close]');
const desktop = window.matchMedia('(min-width: 64em)');

if (dialog && openButton && closeButton) {
  openButton.hidden = false;

  openButton.addEventListener('click', () => dialog.showModal());
  closeButton.addEventListener('click', () => dialog.close());

  // The white bar fills the dialog box, so a click that lands on the dialog
  // element itself was on its ::backdrop, the dimmed page
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // The menu button is hidden on desktop, so never leave the menu open there
  desktop.addEventListener('change', (event) => {
    if (event.matches) dialog.close();
  });
}
