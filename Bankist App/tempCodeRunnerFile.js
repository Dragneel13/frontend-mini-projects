tabsContainer.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab');
  console.log(clicked);
  //guard clause
  if (!clicked) return;
  //removing active tabs
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  //adding the class on the tab which was clicked
  clicked.classList.add('operations__tab--active');
  console.log(clicked.dataset.tab);
  //activate content area
  tabsContent.forEach(c => c.classList.remove('operations__content--active'));

  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
  //removing previously active tabs
});