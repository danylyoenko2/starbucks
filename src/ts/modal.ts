const btn = document.querySelector("[data-menu='btn']") as HTMLButtonElement;
const menu = document.querySelector("[data-menu='nav']");

const menuList = menu?.children[0];

const handleModal = () => {
  if (menu?.classList.contains("hidden")) {
    menu.classList.remove("hidden");
    btn.classList.add("active");
    btn.children[0].classList.add("hidden");
    return;
  }

  menu?.classList.add("hidden");
  btn.classList.remove("active");
  btn.children[0].classList.remove("hidden");
};

btn?.addEventListener("click", handleModal);
menuList?.addEventListener("click", handleModal);
