window.onload = () => {
        const intro = document.getElementById("intro-page");
        const flowerPage = document.getElementById("flower-page");
      
        // Setelah 4 detik, halaman intro akan hilang dan bunga muncul
        setTimeout(() => {
          intro.style.opacity = "0";
      
          // Setelah fade out selesai
          setTimeout(() => {
            intro.classList.add("hidden");
            flowerPage.classList.remove("hidden");
            flowerPage.classList.remove("container"); // aktifkan animasi bunga
          }, 1000);
        }, 4000);
      };
      