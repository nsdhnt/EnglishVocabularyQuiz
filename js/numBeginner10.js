const quizData = [
        {
            word: "Apple",
            choices: ["りんご", "みかん", "ぶどう", "バナナ"],
            answer: "りんご"
        },
        {
            word: "Dog",
            choices: ["ねこ", "うさぎ", "いぬ", "とり"],
            answer: "いぬ"
        },
        {
            word: "Water",
            choices: ["お茶", "水", "牛乳", "ジュース"],
            answer: "水"
        },
        {
            word: "Happy",
            choices: ["悲しい", "怒る", "嬉しい", "眠い"],
            answer: "嬉しい"
        },
        {
            word: "School",
            choices: ["学校", "公園", "駅", "病院"],
            answer: "学校"
        },
        {
            word: "Book",
            choices: ["ノート", "鉛筆", "本", "かばん"],
            answer: "本"
        },
        {
            word: "Rain",
            choices: ["晴れ", "雪", "雨", "くもり"],
            answer: "雨"
        },
        {
            word: "Friend",
            choices: ["友達", "家族", "先生", "いとこ"],
            answer: "友達"
        },
        {
            word: "Morning",
            choices: ["昼", "夜", "夕方", "朝"],
            answer: "朝"
        },
        {
            word: "Blue",
            choices: ["赤", "青", "黄色", "緑"],
            answer: "青"
        }
];

const p = document.querySelector("p");
const choices = document.querySelectorAll(".choice p");
const choiceDatas = quizData;
const trueIcon = document.querySelector(".trueIcon");
const falseIcon = document.querySelector(".falseIcon");

console.log(quizData[0]);
console.log(quizData[0].answer);
console.log(choices);

// p.innerHTML = `<h1>あ</h1>`;

const word = document.querySelector(`.vocabulary`);
const quizNam = document.querySelector(`.quizNam`);
let currentIndex = 0;

function showQuiz(){
    trueIcon.style.display = `none`;
    falseIcon.style.display = `none`;

    // const currentQuiz = quizData[currentIndex];


    word.textContent = quizData[currentIndex].word;
    quizNam.textContent = `${currentIndex + 1}/10`;
    choices.forEach((choice, index) => {
        choice.textContent = quizData[currentIndex].choices[index];
    });
}
showQuiz();

choices.forEach((choice, index) => {
    // word.textContent = quizData[currentIndex].word;
    // choice.textContent = quizData[currentIndex].choices[index];
    choice.addEventListener(`click`, () => {
        if(quizData[currentIndex].answer === quizData[currentIndex].choices[index]){
            trueIcon.style.display = `block`;
        }
        else if(quizData[currentIndex].answer != quizData[currentIndex].choices[index]){
            falseIcon.style.display = `block`;
        }
        setTimeout(() => {
            currentIndex ++;
            if(currentIndex < quizData.length){
                showQuiz();
            } else{
                alert(`終了！お疲れ様でした！`)
            }
        },1000);
    });
});


let count = 0;
const quizTime = document.querySelector(`.quizTime`);
setInterval(()=>{
    count++;
    quizTime.textContent = `${count}s`;
},1000);

