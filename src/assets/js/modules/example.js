const expands = Array.from(document.querySelectorAll('.example__product_card'));
const expandOpeners = document.querySelectorAll('.example__product_dot');

expandOpeners?.forEach((opener, idx) => {
  opener?.addEventListener('click', () => {
    expands?.forEach((expand, index) => {
      expand?.classList?.add('triggered');
      if (idx === index) {
        expand?.classList?.toggle('open');
      } else {
        expand?.classList?.remove('open');
      }
    })
  });
});
