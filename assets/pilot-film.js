(() => {
  const film = document.querySelector('.film video');
  const cover = document.querySelector('.film button');
  if (!film || !cover) return;
  cover.hidden = false;
  const showControls = () => {
    cover.hidden = true;
    film.controls = true;
    film.tabIndex = 0;
  };
  film.tabIndex = -1;
  film.controls = false;
  film.addEventListener('play', showControls);
  cover.addEventListener('click', () => {
    showControls();
    film.focus({preventScroll:true});
    film.play().catch(showControls);
  });
})();
