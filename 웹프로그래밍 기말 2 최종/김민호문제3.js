var stage7Options = [
  { text: "두부", isCorrect: 0 },
  { text: "콩나물", isCorrect: 0 },
  { text: "계란", isCorrect: 1 },
  { text: "오이", isCorrect: 0 }
];
shuffle(stage7Options);

var btnHtml7 = "";
for (var i = 0; i < stage7Options.length; i++) {
  btnHtml7 = btnHtml7 +
    "<button onclick='check7(" + stage7Options[i].isCorrect + ")'>" +
    circleNums[i] + " " + stage7Options[i].text +
    "</button>";
}
document.getElementById('stage7Buttons').innerHTML = btnHtml7;

function check7(choice) {
  if (choice == 1) {
    alert("정답입니다!");
    setStageScore('stage7', 1);
    goNextStage();
  } else {
    alert("다시 골라보세요!");
  }
}