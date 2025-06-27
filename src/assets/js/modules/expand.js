const expands = Array.from(document.querySelectorAll('.expand'));
const expandOpeners = document.querySelectorAll('.expand-opener');
let expandsMap = {};

expands?.forEach((expand) => {
  expandsMap[expand.id] = expand;
})

expandOpeners?.forEach((opener) => {
  opener?.addEventListener('click', () => {
    if (opener.getAttribute("aria-expanded") === 'false') {
      opener.setAttribute("aria-expanded", "true");
    } else {
      opener.setAttribute("aria-expanded", "false");
    }
    expandsMap[opener.getAttribute("aria-controls")]?.classList?.toggle('open');
    opener?.classList.add("triggered");
  });
});
