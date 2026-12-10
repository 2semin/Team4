var stage8Options = [
  { text: "김치", isCorrect: 1 },
  { text: "수박", isCorrect: 0 },
  { text: "귤", isCorrect: 0 },
  { text: "바나나", isCorrect: 0 }
];
shuffle(stage8Options);

var btnHtml8 = "";
for (var i = 0; i < stage8Options.length; i++) {
  btnHtml8 = btnHtml8 +
    "<button onclick='check8(" + stage8Options[i].isCorrect + ")'>" +
    circleNums[i] + " " + stage8Options[i].text +
    "</button>";
}
document.getElementById('stage8Buttons').innerHTML = btnHtml8;

function check8(choice) {
  if (choice == 1) {
    alert("정답입니다!");
    setStageScore('stage8', 1);
    goNextStage();
  } else {
    alert("다시 골라보세요!");
  }
}