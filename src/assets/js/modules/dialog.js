const dialogs = document.querySelectorAll('.dialog');
const dialogsOpener = document.querySelectorAll('button[data-dialog-open]');
const dialogsCloser = document.querySelectorAll('button[data-dialog-close]');

let dialogsMap = new Map();
dialogs?.forEach((dialog) => {
  dialogsMap.set(dialog.getAttribute('id'), dialog);
});

dialogsCloser.forEach((closer) => {
  closer?.addEventListener('click', () =>
    dialogsMap.get(closer.dataset.dialogClose)?.close()
  );
});

dialogsOpener.forEach((opener) => {
  opener?.addEventListener('click', () => {
    dialogsMap.get(opener.dataset.dialogOpen)?.showModal();
  });
});

dialogs?.forEach((dialog) => {
  dialog?.addEventListener('click', closeOnBackDropClick);
});

function closeOnBackDropClick({ currentTarget, target }) {
  const dialog = currentTarget;
  const isClickedOnBackDrop = target === dialog;
  if (isClickedOnBackDrop) {
    dialog?.close();
  }
}
