const scoreList = document.getElementById('score-list');
const history = JSON.parse(localStorage.getItem("quizHistory")) || [];

history.forEach((data, index) => {
    const li = document.createElement('li');
    li.textContent = `${data.date} - 正解：${data.score}/10問（タイム：${data.time}秒）`;
    scoreList.appendChild(li);
});