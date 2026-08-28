'use strict';

const projectAvatar = document.querySelector("[data-project-avatar]");

if (projectAvatar) {
  setTimeout(function () {
    projectAvatar.classList.add("avatar-transitioning-out");

    setTimeout(function () {
      projectAvatar.src = "../assets/images/my-avatar.jpg";
      projectAvatar.classList.remove("avatar-transitioning-out");
      projectAvatar.classList.add("avatar-transitioning-in");

      setTimeout(function () {
        projectAvatar.classList.remove("avatar-transitioning-in");
      }, 600);
    }, 600);
  }, 3000);
}
