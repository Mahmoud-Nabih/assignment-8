var quotes = [
    "“Be yourself; everyone else is already taken.”",
    '“So many books, so little time.”',
    "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    "“A room without books is like a body without a soul.”"
];

var para = document.getElementById('kalam');

function getEvent() {
     var randomIndex = Math.floor(Math.random() * quotes.length);
    kalam.textContent = quotes[randomIndex];
}