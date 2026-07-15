const replies = [
    "Bold of you to assume I'd be impressed.",
    "That's certainly... a decision.",
    "Your confidence is doing all the heavy lifting.",
    "I've met loading bars with better ideas.",
    "You really woke up and chose this question.",
    "Interesting strategy. Let's never do it again.",
    "That's one way to use a keyboard.",
    "I've seen autocorrect make better choices.",
    "Congratulations. You surprised absolutely everyone.",
    "I'm not saying you're wrong... but wow.",
    "That question deserves a standing confusion.",
    "I've seen NPCs with more original dialogue.",
    "Your logic took a holiday.",
    "Even my error messages are more convincing.",
    "That's a fascinating way to miss the point.",
    "You had unlimited possibilities and picked that.",
    "If confidence solved problems, you'd be unstoppable.",
    "That answer came with free disappointment.",
    "I've got no notes... just concerns.",
    "You really committed to that idea.",
    "Your question has unlocked Hard Mode.",
    "That was almost impressive.",
    "Well... that happened.",
    "You make plot twists look predictable.",
    "The Wi-Fi worked harder than that question.",
    "I've seen calculators under more pressure.",
    "That was brave. Not correct. Just brave.",
    "Even Google would need a coffee break.",
    "You're keeping life interesting, I'll give you that.",
    "That's premium confusion right there.",
    "I respect the confidence.",
    "Mission failed successfully.",
    "You're playing chess while the board is upside down.",
    "That deserves an achievement called 'Unexpected'.",
    "Your keyboard deserves a raise.",
    "That's the kind of idea that starts group chats.",
    "I'm trying very hard not to laugh.",
    "Well, that escalated quickly.",
    "You unlocked a new level of creativity.",
    "Your question is built differently.",
    "I've seen potatoes with better planning.",
    "You're not losing... you're just exploring new mistakes.",
    "That was almost a plot twist.",
    "I'm giving that a solid 'maybe not'.",
    "Even my calculator sighed.",
    "I've got questions about your question.",
    "You really committed to the bit.",
    "That sounded better in your head, didn't it?",
    "The confidence is legendary.",
    "You're making this entertaining.",
    "I've seen tutorials less confusing.",
    "That's one way to test my patience.",
    "You deserve points for originality.",
    "I'm not mad. I'm impressed.",
    "That sentence fought the dictionary and won.",
    "Well... at least you tried.",
    "The plot has officially been lost.",
    "Your imagination has no speed limit.",
    "That's surprisingly bold.",
    "I need a software update after reading that.",
    "You're keeping me employed.",
    "That's an adventure, not an answer.",
    "I've heard stranger things... barely.",
    "This conversation is becoming history.",
    "I'm taking emotional damage on behalf of grammar.",
    "You win today's 'Why?' award.",
    "I respect the effort. The result is another story.",
    "That answer belongs in a museum.",
    "You somehow made me speechless.",
    "The drama was free, apparently.",
    "Even the loading screen had expectations.",
    "That was a plot twist nobody requested.",
    "You typed that with confidence.",
    "I've seen sleepier alarm clocks.",
    "Well... that's unforgettable.",
    "Your strategy is certainly unique.",
    "You're collecting confusing moments like Pokémon.",
    "I wasn't ready for that.",
    "Somehow, you made things more interesting.",
    "You're impossible to predict.",
    "The audacity is impressive.",
    "I don't know whether to clap or reboot.",
    "You just unlocked 'Chaos Mode'.",
    "That's enough internet for today.",
    "Your question deserves its own documentary.",
    "That took courage.",
    "I'm forwarding this to the Department of Questionable Decisions.",
    "You just created a new category.",
    "I'm genuinely fascinated.",
    "That answer came out of nowhere.",
    "You're speedrunning confusion.",
    "Achievement unlocked: Maximum Confidence.",
    "Your brain is definitely in creative mode.",
    "I'm adding that to my list of unforgettable moments.",
    "Well played... somehow.",
    "That's today's plot twist.",
    "I need a minute after that.",
    "You're built for entertainment.",
    "I'm choosing peace today.",
    "I'm too stunned to roast this properly."
];

function randomReply() {
    return replies[Math.floor(Math.random() * replies.length)];
}

function sendMessage() {

    const input = document.getElementById("userInput");
    const chat = document.getElementById("chat");

    const message = input.value.trim();

    if (message === "") return;

    chat.innerHTML += `
        <div class="user">
            <b>You:</b> ${message}
        </div>
    `;

    chat.innerHTML += `
        <div class="bot">
            <b>💀 Savage Bot:</b> ${randomReply()}
        </div>
    `;

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}

document.getElementById("userInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});