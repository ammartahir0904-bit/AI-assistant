const userInput     = document.getElementById("user-input");
const askBtn        = document.getElementById("ask-btn");
const charCount     = document.getElementById("char-count");
const responseSection = document.getElementById("response-section");
const responseText  = document.getElementById("response-text");
const loadingDots   = document.getElementById("loading-dots");
const currentIcon   = document.getElementById("current-icon");
const currentMode   = document.getElementById("current-mode");
const responseIcon  = document.getElementById("response-icon");
const modeButtons   = document.querySelectorAll(".mode-btn"); 
const API_KEY="[ENCRYPTION_KEY]"
const URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + API_KEY;
const currentModeData={
    mode:"Explain",
    color:"#f59e0b",
    icon:"",
    Placeholder:"e.g Enter the Code"

}
modeButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    modeButtons.forEach(function(btn) {
      btn.classList.remove("active");
      btn.style.borderColor = "";  
      btn.style.color = "";       
      btn.style.background = ""; 
    });
    button.classList.add("active");
    const color       = button.getAttribute("data-color"); 
    const icon        = button.getAttribute("data-icon");
    const placeholder = button.getAttribute("data-placeholder");
    const mode        = button.getAttribute("data-mode");
    button.style.borderColor = color;
    button.style.color       = color;
    button.style.background  = color + "20"; // "20" = 12% opacity

    currentIcon.textContent = icon;
    currentMode.textContent = mode.toUpperCase();


    userInput.placeholder = placeholder;

    responseIcon.textContent = icon;

    currentModeData = { mode, color, icon, placeholder };

    document.documentElement.style.setProperty("--accent", color);

    responseSection.style.display = "none";
    responseText.textContent = "";
    userInput.value = "";
    charCount.textContent = "0 chars";

  });
});


userInput.addEventListener("input",function(){
    const lengths=userInput.value.length
    charCount.textContent=` ${lengths} chars`
    if (lengths === 0) {
        askBtn.disabled=true
        }else{
            askBtn.disabled=false

        }

})


userInput.addEventListener("keydown",function(){
    if (Event.ctrlkey&& Event.key==="Enter") {
        askScholar()
        
    }
})

function askScholar() {
    const question=userInput.value.trim()
    if (question==="")return;
            responseSection.style.display="block"
        loadingDots.style.display="inline"
        responseText.textContent=""
        askBtn.disabled=true
askBtn.addEventListener("click",askScholar)
fetch(URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    contents: [{
      parts: [{ text: question }]
    }]
  })
})
    }


fetch()
.then(res=>res.json())
.then(data=>{
const answer = data.candidates[0].content.parts[0].text;
responseSection.style.display="block"
responseText.textContent = answer;  
loadingDots.style.display = "none";
})
.catch(err=> {
 responseText.textContent = "❌ Something went wrong. Check your API key.";
  loadingDots.style.display = "none";
});
