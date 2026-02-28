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
const quizNum = document.querySelector(`.quizNum`);
let currentIndex = 0;

const trueA = [];
const falseA = [];
const answerBox = [];
const quizWrap = document.querySelector(`.quizWrap`);
const quizCardResult = document.querySelector(`.quizCardResult`);
const trueNam = document.querySelector(`.trueNam`);
const time = document.querySelector(`.time`);

const reviewBtn = document.querySelector(".review");      // 「振り返り」ボタン
const returnBtn = document.querySelector(".returnBtn");   // 「結果発表に戻る」ボタン
const quizCardReview = document.querySelector(".quizCardReview"); // 振り返りの箱
const quizNumbers = document.querySelectorAll(`.quizNumber`);
const myAnswers = document.querySelectorAll(`.myAnswer`);
const answers = document.querySelectorAll(`.answer`);

let count = 0;
const quizTime = document.querySelector(`.quizTime`);
timerId = setInterval(()=>{
    count++;
    quizTime.textContent = `${count}s`;
},1000);



function showQuiz(){
    trueIcon.style.display = `none`;
    falseIcon.style.display = `none`;

    // const currentQuiz = quizData[currentIndex];


    word.textContent = quizData[currentIndex].word;
    quizNum.textContent = `${currentIndex + 1}/10`;
    choices.forEach((choice, index) => {
        choice.textContent = quizData[currentIndex].choices[index];
    });
}
showQuiz();

choices.forEach((choice, index) => {
    // word.textContent = quizData[currentIndex].word;
    // choice.textContent = quizData[currentIndex].choices[index];
    choice.addEventListener(`click`, () => {
        answerBox.push(quizData[currentIndex].choices[index]);
        if(quizData[currentIndex].answer === quizData[currentIndex].choices[index]){
            trueIcon.style.display = `block`;
            trueA.push(quizData[currentIndex].choices[index]);
        }
        else if(quizData[currentIndex].answer != quizData[currentIndex].choices[index]){
            falseIcon.style.display = `block`;
            falseA.push(quizData[currentIndex].choices[index]);
        }
        setTimeout(() => {
            currentIndex ++;
            if(currentIndex < quizData.length){
                showQuiz();
            } else{
                clearInterval(timerId);
                alert(`終了！お疲れ様でした！`);
                trueIcon.style.display = `none`;
                falseIcon.style.display = `none`;
                quizWrap.style.display = `none`;
                quizCardResult.style.display = `block`;
                trueNam.textContent = `正答数：${trueA.length}/10問`;
                time.textContent = `タイム：${count}秒`;
                console.log(trueA);
                console.log(falseA);
                console.log(answerBox);
                quizNumbers.forEach((quizNumber, index) => {
                    quizNumber.textContent = `第${index + 1}問 ${quizData[index].word}`;
                });
                myAnswers.forEach((myAnswer, index) => {
                    console.log(myAnswer);
                    console.log(index);
                    console.log(answerBox);
                    myAnswer.textContent = `回答：${answerBox[index]}`;
                });
                answers.forEach((answer, index) => {
                    answer.textContent = `正解：${quizData[index].answer}`;
                });
            }
        },1000);
    });
});

reviewBtn.addEventListener("click", () => {
    quizCardResult.style.display = "none";  // 結果を隠す
    quizCardReview.style.display = "block"; // 振り返りを見せる
});

// 2. 「結果発表に戻る」ボタンを押したとき
returnBtn.addEventListener("click", () => {
    quizCardReview.style.display = "none";  // 振り返りを隠す
    quizCardResult.style.display = "block"; // 結果をまた見せる
});


// --- 保存処理の追加 ---
const resultData = {
    score: trueA.length,
    time: count,
    date: new Date().toLocaleString() // いつ解いたか
};

// 1. すでに保存されているデータを取得（なければ空の配列を用意）
let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

// 2. 今回の結果を配列に追加
history.push(resultData);

// 3. ローカルストレージに保存（文字列に戻して保存）
localStorage.setItem("quizHistory", JSON.stringify(history));

console.log("保存された履歴:", history);
