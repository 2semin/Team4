var stage1Options = [
  { text: "지팡이", isCorrect: 1 },
  { text: "우산", isCorrect: 0 },
  { text: "안경", isCorrect: 0 },
  { text: "모자", isCorrect: 0 }
];
shuffle(stage1Options);

var btnHtml1 = "";
for (var i = 0; i < stage1Options.length; i++) {
  btnHtml1 = btnHtml1 +
    "<button onclick='check1(" + stage1Options[i].isCorrect + ")'>" +
    (i + 1) + ". " + stage1Options[i].text +
    "</button>";
}
document.getElementById('stage1Buttons').innerHTML = btnHtml1;

function check1(choice) {
  if (choice == 1) {
    alert("정답입니다!");
    setStageScore('stage1', 1);
    goNextStage();
  } else {
    alert("다시 골라보세요!");
  }
}