// Compte à rebours jusqu'à la date de rendu.// La date se règle dans votrechallenge.html (attribut data-deadline).
(function () {  
  const box = document.getElementById("countdown");  
  if (!box) return;
  const deadline = new Date(box.dataset.deadline).getTime();  
  const els = {    
    days: document.getElementById("cd-days"),    
    hours: document.getElementById("cd-hours"),    
    minutes: document.getElementById("cd-minutes"),    
    seconds: document.getElementById("cd-seconds"),  
  };  
  const message = document.getElementById("cd-message");  
  const pad = (n) => String(n).padStart(2, "0");
  function update() {    
    const diff = deadline - Date.now();
    if (isNaN(deadline)) {      
      message.textContent = "Date de rendu invalide.";      
      clearInterval(timer);      
      return;    
    }
    if (diff <= 0) {      
      Object.values(els).forEach((el) => (el.textContent = "00"));      
      message.textContent = "Le temps est écoulé : place au show !";      
      clearInterval(timer);      
      return;   
    }
    els.days.textContent = pad(Math.floor(diff / 86400000));    
    els.hours.textContent = pad(Math.floor((diff / 3600000) % 24));    
    els.minutes.textContent = pad(Math.floor((diff / 60000) % 60));    
    els.seconds.textContent = pad(Math.floor((diff / 1000) % 60));  
  }
  const timer = setInterval(update, 1000);  
  update();
})
();