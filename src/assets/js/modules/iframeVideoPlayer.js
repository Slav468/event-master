if (document.querySelectorAll('.video')) {

  function findVideos() {
  let videos = document.querySelectorAll('.video');

  for (let i = 0; i < videos.length; i++) {
    setupVideo(videos[i]);
  }
}

function setupVideo(video) {
  let link = video.querySelector('.video__link');
  let media = video.querySelector('.video__media');
  let button = video.querySelector('.video__button');
  let id = parseMediaURL(link);

  button.addEventListener('click', () => {
    let iframe = createIframe(id);

    link.remove();
    button.remove();
    video.appendChild(iframe);
    do_startPlaying(id);
  });

  link.removeAttribute('href');
  video.classList.add('video_enabled');
}

function parseMediaURL(link) {
  let regexp = /https:\/\/rutube\.ru\/play\/embed\/([a-zA-Z0-9_-]+)/i;
  let url = link.href;
  let match = url.match(regexp);

  return match[1];
}

function createIframe(id) {
  let iframe = document.createElement('iframe');

  iframe.setAttribute('id', `${id}`);
  iframe.setAttribute('width', '100%');
  iframe.setAttribute('height', '100%');
  iframe.setAttribute('webkitAllowFullScreen', '');
  iframe.setAttribute('mozallowfullscreen', '');
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('frameBorder', '0');
  iframe.setAttribute('allow', 'clipboard-write; autoplay');
  iframe.setAttribute('src', generateURL(id));
  iframe.classList.add('video__media');

  return iframe;
}

function generateURL(id) {
  let query = '?skinColor=ae70e1';

  return 'https://rutube.ru/play/embed/' + id + query;
}

function do_startPlaying(id) {
  const player = document.getElementById(id);
  player.onload = () => {
    player.contentWindow.postMessage(
      JSON.stringify({
        type: 'player:play',
        data: { id: id },
      }),
      '*'
    );
  };
}

findVideos();
}
