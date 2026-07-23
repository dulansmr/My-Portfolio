document.addEventListener("DOMContentLoaded", () => {
    const yearSpan = document.getElementById("year");
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = currentYear;

    initChatbot();
    initTypingEffect();
    initThemeToggle();
});

function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const htmlEl = document.documentElement;

    
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        htmlEl.classList.add("light-mode");
        toggleBtn.textContent = "☀️";
    }

    toggleBtn.addEventListener("click", () => {
        const isLight = htmlEl.classList.toggle("light-mode");

        toggleBtn.textContent = isLight ? "☀️" : "🌙";
        localStorage.setItem("theme", isLight ? "light" : "dark");
    });
}

function initTypingEffect() {
    const target = document.getElementById("typing-text");
    const fullText = "Hi, I'm Dulan.";
    let index = 0;
    let isDeleting = false;

    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseAfterTyping = 1500;
    const pauseAfterDeleting = 500;

    function tick() {
        if (!isDeleting) {
            index++;
            target.textContent = fullText.slice(0, index);

            if (index === fullText.length) {
                isDeleting = true;
                setTimeout(tick, pauseAfterTyping);
            } else {
                setTimeout(tick, typeSpeed);
            }
        } else {
            index--;
            target.textContent = fullText.slice(0, index);

            if (index === 0) {
                isDeleting = false;
                setTimeout(tick, pauseAfterDeleting);
            } else {
                setTimeout(tick, deleteSpeed);
            }
        }
    }

    tick();
}


function initChatbot() {

    const toggleBtn = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const closeBtn = document.getElementById("chat-close");
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    const messages = document.getElementById("chat-messages");

    
    toggleBtn.addEventListener("click", () => {
        chatWindow.classList.toggle("hidden");
    });

    
    closeBtn.addEventListener("click", () => {
        chatWindow.classList.add("hidden");
    });

    const knowledgeBase = [
        {
            keywords: ["skill", "know", "language", "tech", "stack"],
            reply: "Dulan is currently learning Java, database design (EER modeling), and web development basics (HTML, CSS, JS) — like this very chatbot!"
        },
        {
            keywords: ["project", "built", "work", "portfolio"],
            reply: "You can check out Dulan's projects in the Projects section above — scroll up or click 'Projects' in the nav bar."
        },
        {
            keywords: ["contact", "email", "reach", "linkedin", "github"],
            reply: "You can reach Dulan through the Contact section at the bottom of this page, or the links in the navbar."
        },
        {
            keywords: ["cv", "resume"],
            reply: "There's a 'Download CV' button near the top of the page — right next to the 'Get in touch' button."
        },
        {
            keywords: ["student", "study", "studying", "university", "degree"],
            reply: "Dulan is a first-year Software Engineering undergraduate student."
        },
        {
            keywords: ["hi", "hello", "hey"],
            reply: "Hey there! Ask me about Dulan's skills, projects, or how to get in touch."
        }
    ];

    const fallbackReply = "I'm just a simple assistant so I might not know that one — try asking about skills, projects, or contact info!";

    function addMessage(text, sender) {
        const bubble = document.createElement("div");
        bubble.classList.add("chat-msg", sender);
        bubble.textContent = text;
        messages.appendChild(bubble);
        messages.scrollTop = messages.scrollHeight;
    }

    function getBotReply(userText) {
        const lowerText = userText.toLowerCase();
        for (const entry of knowledgeBase) {
            const matched = entry.keywords.some(word => lowerText.includes(word));
            if (matched) {
                return entry.reply;
            }
        }
        return fallbackReply;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const userText = input.value.trim();
        if (userText === "") return;

        addMessage(userText, "user");
        input.value = "";

        setTimeout(() => {
            const reply = getBotReply(userText);
            addMessage(reply, "bot");
        }, 400);
    });
}