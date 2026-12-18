const image = [
  "https://i.pinimg.com/236x/7f/2d/f3/7f2df34008d9d16ff5ab8f2bc84582f0.jpg",
  "https://i.pinimg.com/1200x/22/53/eb/2253eba707ae7f12868b008eb0b16cb2.jpg",
  "https://i.pinimg.com/736x/6e/83/9f/6e839f0f1d49ca5951fbb2b559991c6c.jpg",
  "https://i.pinimg.com/736x/6e/83/9f/6e839f0f1d49ca5951fbb2b559991c6c.jpg",
  "https://i.pinimg.com/736x/4d/0b/07/4d0b07c167f5774aed34ecd7439881ee.jpg",
  "https://i.pinimg.com/736x/e0/54/57/e05457cb36d83bdd0056fd24574ed71f.jpg",
];

const btn = document.getElementById("btnDescobrir");
const container = document.querySelector(".container");
const tituloH1 = document.querySelector(".titulo");

btn.addEventListener("click", gerarMiku);

function gerarMiku() {
  const imgRandow = image[Math.floor(Math.random() * image.length)];

  container.removeChild(tituloH1);
  container.removeChild(btn);

  const imageMiku = document.createElement("img");
  imageMiku.classList.add("miku");
  imageMiku.src = imgRandow;

  container.appendChild(imageMiku);

  gerarNovamente(imageMiku);
}

function gerarNovamente(imageMiku) {
  const btnVoltar = document.createElement("button");
  btnVoltar.textContent = "Gerar novamente";
  container.appendChild(btnVoltar);

  btnVoltar.addEventListener("click", () => {
    container.removeChild(imageMiku);
    container.removeChild(btnVoltar);

    container.appendChild(tituloH1);
    container.appendChild(btn);
  });
}
