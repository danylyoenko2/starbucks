const btn = document.querySelector("[data-menu='btn']") as HTMLButtonElement;
const menu = document.querySelector("[data-menu='nav']");

const handleModal = () => {
  if (menu?.classList.contains("hidden")) {
    menu.classList.remove("hidden");
    btn.classList.add("active");
    return;
  }

  menu?.classList.add("hidden");
  btn.classList.remove("active");
};

btn?.addEventListener("click", handleModal);
