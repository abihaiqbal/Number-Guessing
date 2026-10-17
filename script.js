  const startBtn = document.querySelector(".username");
      const guessBtn = document.querySelector(".search-btn");
      const input = document.querySelector("#number");
      const msg = document.querySelector("#msg");
      const randomNumber = document.getElementById('randomNumber')

      let secretNumber;
      let attempts = 0;

      startBtn.addEventListener("click", function () {
      secretNumber = Math.floor(Math.random() * 100) + 1;
      attempts = 0;
      //randomNumber.innerHTML = secretNumber;
      msg.innerText = "Game start ho gaya! Ab guess karo";
      alert("Game Started!");
      });

       guessBtn.addEventListener("click", function () {
       if (!secretNumber) {
       alert("Pehle START BUTTON dabao");
       return;
       }

      let guess = Number(input.value);
      attempts++;

      if (guess < 1 || guess > 100) {
        alert("1 se 100 ke darmiyan number likho");
      } else if (guess < secretNumber) {
        alert("Number chhota hai");
      } else if (guess > secretNumber) {
        alert("Number bara hai");
      } else {
        alert("🎉Mubarak ho! Sahi number");
        msg.innerText = "🎉Jeet gaye!";
        secretNumber = null;
      }
        input.value = "";
      });