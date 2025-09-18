// chatbot.js

function analyzeMood(text) {
  const t = text.toLowerCase();
  if (t.includes("happy") || t.includes("joyful") || t.includes("excited")) return "Happy";
  if (t.includes("sad") || t.includes("down") || t.includes("unhappy")) return "Sad";
  if (t.includes("love") || t.includes("romantic") || t.includes("in love")) return "Romantic";
  if (t.includes("party") || t.includes("celebrate") || t.includes("fun")) return "Party";
  if (t.includes("hi") || t.includes("hello")) return "General_Greeting";
  if (t.includes("how are you")) return "General_HowAreYou";
  if (t.includes("what is your name")) return "General_Name";
  if (t.includes("thank you") || t.includes("thanks")) return "General_Thanks";
  if (t.includes("bye") || t.includes("goodbye")) return "General_Bye";
  if (t.includes("hobbies") || t.includes("free time")) return "General_Hobbies";
  if (t.includes("favorite music") || t.includes("favorite genre")) return "General_FavoriteMusic";
  if (t.includes("weather") || t.includes("outside")) return "General_Weather";
  if (t.includes("day going") || t.includes("day been")) return "General_Day";
  if (t.includes("how old are you") || t.includes("age")) return "General_Age";
  if (t.includes("who are you") || t.includes("what are you")) return "General_Chatbot";
  if (t.includes("where are you") || t.includes("location")) return "General_Location";
  return "Neutral";
}

function displayChatResponse(message) {
  const responseList = document.getElementById('responseList');
  const li = document.createElement('li');
  li.innerHTML = message;
  responseList.appendChild(li);
}

function displayUserInput(text) {
  const responseList = document.getElementById('responseList');
  const li = document.createElement('li');
  li.className = 'user-input';
  li.textContent = text;
  responseList.appendChild(li);
}

function handleChatResponse(input) {
  const mood = analyzeMood(input);
  let response = '';

  switch (mood) {
    case 'Happy':
      response = 'You seem happy! <a href="happy.html">Play Happy Songs</a>';
      setTimeout(() => { window.location.href = 'happy.html'; }, 2000);
      break;
    case 'Sad':
      response = 'Feeling low? <a href="sad.html">Try this Sad Playlist</a>';
      setTimeout(() => { window.location.href = 'sad.html'; }, 2000);
      break;
    case 'Romantic':
      response = 'Love in the air? <a href="romantic.html">Romantic Songs</a>';
      setTimeout(() => { window.location.href = 'romantic.html'; }, 2000);
      break;
    case 'Party':
      response = 'Party mood? <a href="party.html">Let’s dance!</a>';
      setTimeout(() => { window.location.href = 'party.html'; }, 2000);
      break;
    case 'General_Greeting':
      response = 'Hello! How can I assist you today?';
      break;
    case 'General_HowAreYou':
      response = "I'm just a chatbot, but I'm here to help! How are you feeling today?";
      break;
    case 'General_Name':
      response = "I'm your friendly music recommendation bot. What's your name?";
      break;
    case 'General_Thanks':
      response = "You're welcome! If you need anything else, just let me know.";
      break;
    case 'General_Bye':
      response = "Goodbye! Hope to chat with you again soon.";
      break;
    case 'General_Hobbies':
      response = "I enjoy recommending music! What about you?";
      break;
    case 'General_FavoriteMusic':
      response = "I love all kinds of music. What's your favorite genre?";
      break;
    case 'General_Weather':
      response = "Weather can really set the mood for music. What's it like there?";
      break;
    case 'General_Day':
      response = "How has your day been so far? Any plans for later?";
      break;
    case 'General_Age':
      response = "You're never too old or young for great music!";
      break;
    case 'General_Chatbot':
      response = "I'm here to chat and recommend the best music for you.";
      break;
    case 'General_Location':
      response = "I'd love to know more about your place. Want music from your region?";
      break;
    default:
      response = 'Hmm, I didn’t catch that. Try saying "happy", "sad", "romantic", or "party".';
  }

  displayChatResponse(response);
}

function sendMessage() {
  const input = document.getElementById('userInput').value.trim();
  if (input) {
    displayUserInput(input);
    handleChatResponse(input);
    document.getElementById('userInput').value = '';
  }
}
