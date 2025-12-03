const btns = document.querySelector('.buttons');
const btnStart = document.querySelector('.buttonStart');
const btnEnd = document.querySelector('.buttonStop');
const textArea = document.querySelector('.textArea');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.interimResults = true;


btnStart.addEventListener('click', () => {
    btnStart.style.display = 'none';
    btnEnd.style.display = 'inline-block';
    recognition.start();
    console.log("Listening...");
});

btnEnd.addEventListener('click', () => {
    btnStart.style.display = 'inline-block';
    btnEnd.style.display = 'none';
    recognition.stop();
    console.log("Stopped listening.");
});


let text = '';
recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    textArea.innerHTML = `<div class="interim">${transcript}</div>`;

    if (event.results[0].isFinal) {
        text = transcript;
    }
    console.log("You said:", text);
};

recognition.onend = () => {
    textArea.innerHTML = "";
    btnStart.style.display = 'inline-block';
    btnEnd.style.display = 'none';
    if (text.trim().length > 0) {
        const div = document.createElement('div');
        div.textContent = text;
        textArea.appendChild(div);
    }

    console.log("Recognition ended.");
};



