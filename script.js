function openMenu() {
  document.getElementById("sidebar").style.width = "250px";
  document.querySelector(".menu_background").style.display = "none";
  document.body.style.overflow = "hidden"; // trava o scroll quando menu abre
}

function fecharMenu() {
  document.getElementById("sidebar").style.width = "0";
  document.querySelector(".menu_background").style.display = "flex";
  document.body.style.overflow = "auto"; // libera o scroll de novo
}

function irPara(id) {
  fecharMenu();

  setTimeout(() => {
    const secao = document.getElementById(id);
    if (secao) {
      secao.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, 300); // espera o menu fechar antes de rolar
}




//ACABOU