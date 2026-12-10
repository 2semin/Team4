var stage6Options = [
  { text: "미역", isCorrect: 1 },
  { text: "감자", isCorrect: 0 },
  { text: "고구마", isCorrect: 0 },
  { text: "옥수수", isCorrect: 0 }
];
shuffle(stage6Options);

var btnHtml6 = "";
for (var i = 0; i < stage6Options.length; i++) {
  btnHtml6 = btnHtml6 +
    "<button onclick='check6(" + stage6Options[i].isCorrect + ")'>" +
    circleNums[i] + " " + stage6Options[i].text +
    "</button>";
}
document.getElementById('stage6Buttons').innerHTML = btnHtml6;

function check6(choice) {
  if (choice == 1) {
    alert("정답입니다!");
    setStageScore('stage6', 1);
    goNextStage();
  } else {
    alert("다시 골라보세요!");
  }
}