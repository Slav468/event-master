const headerMenuOpeners = document.querySelectorAll('button.header__menu_link[aria-expanded]');
const headerMenuClosers = document.querySelectorAll('button.header-menu__close');
const headerMenuLinks = document.querySelectorAll('a.header__menu_link.link[href]');
const headerMenus = document.querySelectorAll('dialog.header-menu');
let headerMenusMap = {};
let headerMenuOpenersMap = {};

headerMenus?.forEach((menu) => {
  headerMenusMap[menu.id] = menu;
})

headerMenuOpeners?.forEach((opener) => {
  headerMenuOpenersMap[opener.getAttribute('aria-controls')] = opener;
})

headerMenuOpeners.forEach((opener) => {
  opener?.addEventListener('click', () => openHeaderMenuClick(opener));
  opener?.addEventListener('mouseover', () => openHeaderMenu(opener));
});

function openHeaderMenu(opener) {
  const idMenu = opener.getAttribute("aria-controls");
  if (headerMenusMap[idMenu]?.hasAttribute('open')) return;
  closeAnyHeaderMenu();
  opener?.setAttribute("aria-expanded", "true")
  headerMenusMap[idMenu]?.show();
  document.addEventListener("keydown", closeDialogOnPressEsc);
  headerMenusMap[idMenu]?.addEventListener('mouseover', closeOnBackDrop);
  headerMenuLinks?.forEach((menuLink) => {
    menuLink?.addEventListener('mouseover', closeAnyHeaderMenu);
  })
}

function openHeaderMenuClick(opener) {
  const idMenu = opener.getAttribute("aria-controls");
  if (headerMenusMap[idMenu]?.hasAttribute('open')) return;
  opener?.setAttribute("aria-expanded", "true")
  headerMenusMap[idMenu]?.show();
  document.addEventListener("keydown", closeDialogOnPressEsc)
  headerMenuClosers?.forEach((closer) => {
    closer?.addEventListener('click', closeAnyHeaderMenu);
  });
}

function closeAnyHeaderMenu() {
  headerMenus?.forEach((menu) => {
    if (menu.hasAttribute("open")) {
      menu?.close();
      headerMenuOpenersMap[menu.id]?.setAttribute("aria-expanded", "false");

      document.removeEventListener("keydown", closeDialogOnPressEsc);
      headerMenuOpenersMap[menu.id]?.removeEventListener('mouseover', closeOnBackDrop);
      headerMenuLinks?.forEach((menuLink) => {
        menuLink?.removeEventListener('mouseover', closeAnyHeaderMenu);
      })
      headerMenuClosers?.forEach((closer) => {
        closer?.removeEventListener('click', closeAnyHeaderMenu);
      });
    }
  })
}

function closeDialogOnPressEsc(event) {
  if (event.key === "Escape") {
    closeAnyHeaderMenu()
  }
}

function closeOnBackDrop({ currentTarget, target }) {
  const headerMenu = currentTarget;
  const isClickedOnBackDrop = target === headerMenu;
  if (isClickedOnBackDrop) {
    headerMenu?.close();
    headerMenuOpenersMap[headerMenu.id].setAttribute("aria-expanded", "false");

    headerMenu?.removeEventListener('mouseover', closeOnBackDrop);
    headerMenuLinks?.forEach((menuLink) => {
      menuLink?.removeEventListener('mouseover', closeAnyHeaderMenu);
    })
  }
}
