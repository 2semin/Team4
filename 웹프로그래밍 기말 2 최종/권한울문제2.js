var stage2Options = [
  { text: "콩나물국", isCorrect: 1 },
  { text: "미역국", isCorrect: 0 },
  { text: "된장국", isCorrect: 0 },
  { text: "김치찌개", isCorrect: 0 }
];
shuffle(stage2Options);

var btnHtml2 = "";
for (var i = 0; i < stage2Options.length; i++) {
  btnHtml2 = btnHtml2 +
    "<button onclick='check2(" + stage2Options[i].isCorrect + ")'>" +
    (i + 1) + ". " + stage2Options[i].text +
    "</button>";
}
document.getElementById('stage2Buttons').innerHTML = btnHtml2;

function check2(choice) {
  if (choice == 1) {
    alert("정답입니다!");
    setStageScore('stage2', 1);
    goNextStage();
  } else {
    alert("다시 골라보세요!");
  }
}