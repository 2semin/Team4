var mathData = [
  { q: "20 + 14 = ", a: 34 },
  { q: "15 + 32 = ", a: 47 },
  { q: "25 + 11 = ", a: 36 },
  { q: "37 - 12 = ", a: 25 },
  { q: "20 - 5 = ", a: 15 },
  { q: "19 - 6 = ", a: 13 }
];
shuffle(mathData);

var mathHtml = "";
for (var i = 0; i < mathData.length; i++) {
  mathHtml = mathHtml +
    "<div class='math-row'>" +
    (i + 1) + ") " + mathData[i].q +
    "<input id='a" + i + "' type='number'> " +
    "<span id='r" + i + "'></span>" +
    "</div>";
}
document.getElementById('mathContainer').innerHTML = mathHtml;

function check4() {
  var count = 0;

  for (var i = 0; i < 6; i++) {
    var user = document.getElementById("a" + i).value;

    if (user != "" && Number(user) == mathData[i].a) {
      document.getElementById("r" + i).innerText = " O";
      count = count + 1;
    } else {
      document.getElementById("r" + i).innerText = " X";
    }
  }

  setStageScore('stage4', count);
  document.getElementById("result4").innerText = count + "개 정답입니다.";
  document.getElementById("finishBtn").classList.remove("hidden");
}

function finishQuiz() {
  goNextStage();
}