const button = document.querySelector('button');
button.onclick = function (e) {
  console.log('search');
};

fetch(
  'https://api.openweathermap.org/data/2.5/weather?q=Goma&appid=f4438217aa4397f7f4f230a9484925f1',
)
  .then((res = (res) => res.json()))
  .then((data) => {
    console.log(data);
  });
