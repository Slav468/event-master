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



const expands = Array.from(document.querySelectorAll('.expand'));
const burger = document.querySelector('.burger');
const expandSearch = document.querySelector('.header__search-m');
const searchDialog = document.querySelector('.search');
const searchDialogWrap = document.querySelector('.search__wrap');
let expandsMap = {};

expands?.forEach((expand) => {
  expandsMap[expand.id] = expand;
})

burger?.addEventListener('click', () => {
  if (burger.getAttribute("aria-expanded") === 'false') {
    burger.setAttribute("aria-expanded", "true");
    expandSearch.setAttribute("aria-expanded", "false");
    expandsMap[expandSearch.getAttribute("aria-controls")]?.classList?.remove('open');
  } else {
    burger.setAttribute("aria-expanded", "false");
  }
  expandsMap[burger.getAttribute("aria-controls")]?.classList?.toggle('open');
  burger?.classList.add("triggered");
});

expandSearch?.addEventListener('click', () => {
  if (expandSearch.getAttribute("aria-expanded") === 'false') {
    expandSearch.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-expanded", "false");
    expandsMap[burger.getAttribute("aria-controls")]?.classList?.remove('open');
  } else {
    expandSearch.setAttribute("aria-expanded", "false");
  }
  expandsMap[expandSearch.getAttribute("aria-controls")]?.classList?.toggle('open');
  expandSearch?.classList.add("triggered");
});

searchDialog?.addEventListener('click', (e) => {
  if (e.target === searchDialog) {
    expandSearch.setAttribute("aria-expanded", "false");
    expandsMap[expandSearch.getAttribute("aria-controls")]?.classList?.toggle('open');
  }
})
