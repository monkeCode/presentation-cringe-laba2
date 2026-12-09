'use strict';
const signature = document.querySelector('#signature');
for (const slide of document.querySelectorAll('.slide')) slide.append(signature.content.cloneNode(true));
for (const button of document.querySelectorAll('[data-go]')) {
  button.addEventListener('click', event => {
    event.stopPropagation();
    const slide = document.getElementById(button.dataset.go);
    const index = [...document.querySelectorAll('.slide')].indexOf(slide);
    window.shower.goTo(index);
    window.shower.enterFullMode();
    button.blur();
  });
}
