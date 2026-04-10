const quotes = [
"Success is not final, failure is not fatal",
"Dream big. Start small. Act now.",
"Consistency beats talent.",
"Do something today your future self will thank you for.",
"Push yourself, because no one else will.",
"Small steps every day lead to big results.",
"Dont stop until you are proud.",
"Hard work always pays off.",
"Stay focused and never give up.",
"Believe in yourself.",
"Your only limit is your mind.",
"Make it happen.",
"Discipline is the key to success.",
"Learn, practice, improve, repeat.",
"Success comes from consistency.",
"You are stronger than you think.",
"Start where you are. Use what you have.",
"Progress, not perfection.",
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');
button.addEventListener('click',()=>{
      const index = Math.floor(Math.random()*20);

      quote.textContent = quotes[index];
});
