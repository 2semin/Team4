var quizData = [
  { question: "바람이 ____.", options: ["떠오른다", "나타난다", "분다"], answerText: "분다" },
  { question: "단풍은 ____에 볼 수 있다.", options: ["가을", "겨울", "바위"], answerText: "가을" },
  { question: "종이가 ____.", options: ["바쁘다", "깨끗하다", "회복되다"], answerText: "깨끗하다" }
];
shuffle(quizData);

var quizContainer = document.getElementById('quizContainer');
var correctAnswers = [];
var quizHtml = "";

for (var i = 0; i < quizData.length; i++) {
  var item = quizData[i];
  shuffle(item.options);

  var correctNum = "";
  var optionsHtml = "";

  for (var k = 0; k < item.options.length; k++) {
    if (item.options[k] == item.answerText) {
      correctNum = String(k + 1);
    }
    optionsHtml = optionsHtml + (k + 1) + ". " + item.options[k] + "    ";
  }
  correctAnswers.push(correctNum);

  quizHtml = quizHtml +
    "<div class='question-box'>" +
    "<strong>" + (i + 1) + ". " + item.question + "</strong><br>" +
    optionsHtml + "<br>" +
    "정답 입력: <input type='number' id='ans" + (i + 1) + "' min='1' max='3'> 번" +
    "</div>";
}
quizContainer.innerHTML = quizHtml;

function gradeQuiz() {
  var correctCount = 0;
  var wrongText = "";

  for (var i = 0; i < correctAnswers.length; i++) {
    var userAns = document.getElementById('ans' + (i + 1)).value;

    if (userAns == correctAnswers[i]) {
      correctCount = correctCount + 1;
    } else {
      if (wrongText != "") {
        wrongText = wrongText + ", ";
      }
      wrongText = wrongText + (i + 1) + "번";
    }
  }

  var resultDiv = document.getElementById('result2');
  resultDiv.style.color = '#1971c2';

  if (wrongText == "") {
    resultDiv.innerText = "정답 개수: " + correctCount + "개 (모두 맞혔습니다!)";
  } else {
    resultDiv.innerText = "정답 개수: " + correctCount + "개 / 틀린 문제: " + wrongText;
  }

  setStageScore('page2', correctCount); 
  document.getElementById('nextBtn2').style.display = 'inline-block';
}