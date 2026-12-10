// Mobile and tablet menu: a native <dialog> opened with showModal(), which
// traps focus, closes on Escape and returns focus to the menu button.
// This script adds the button, closing from the × or a click on the dimmed
// page, and closing when the screen widens to the desktop layout.
const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeButton = document.querySelector<HTMLButtonElement>('[data-menu-close]');
const desktopNav = document.querySelector<HTMLElement>('[data-desktop-nav]');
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

  // The menu button is hidden on desktop, so never leave the menu open there.
  // close() returns focus to that hidden button, which would drop keyboard
  // users at the top of the page, so focus moves to the same link in the
  // desktop nav instead (or its current-page link).
  desktop.addEventListener('change', (event) => {
    if (!event.matches || !dialog.open) return;
    const focused = document.activeElement;
    const wasInMenu = focused instanceof HTMLElement && dialog.contains(focused);
    dialog.close();
    if (!wasInMenu || !desktopNav) return;
    const links = [...desktopNav.querySelectorAll<HTMLAnchorElement>('a')];
    const same = links.find((link) => link.textContent === focused.textContent);
    (same ?? desktopNav.querySelector<HTMLAnchorElement>('[aria-current="page"]'))?.focus();
  });
}
