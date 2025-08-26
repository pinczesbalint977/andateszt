const navlinks = document.getElementById("navlinks");
const navul = document.getElementById("ull");
const navham = document.getElementById("ham");
const hambi = document.getElementById("hambi")



    function toggleMenu(){

        navlinks.classList.add('active');
        navul.classList.add('ulactive');
        navham.classList.add('hamactive');
        hambi.classList.add('hambiactive');

    }


    function removetoggle(){
        navlinks.classList.remove('active');
        navul.classList.remove('ulactive');
        navham.classList.remove('hamactive');
        hambi.classList.remove('hambiactive');

    }



    document.addEventListener("DOMContentLoaded", function () {
  const mainImg = document.getElementById("gallery-main-img");
  const thumbs = document.querySelectorAll(".thumb");

  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      const newImg = thumb.dataset.image;

      // animált áttűnés
      mainImg.style.opacity = 0;

      setTimeout(() => {
        mainImg.src = newImg;
        mainImg.style.opacity = 1;
      }, 300);

      // kijelölés frissítése
      thumbs.forEach(t => t.classList.remove("selected-thumb"));
      thumb.classList.add("selected-thumb");
    });
  });
});

