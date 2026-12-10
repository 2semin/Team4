var stage5Data = [
  {
    name: "q1",
    question: "음식물 쓰레기가 아닌 것은?",
    options: [
      { text: "사과 껍질", val: "0" },
      { text: "바나나 껍질", val: "0" },
      { text: "계란 껍질", val: "1" },
      { text: "귤 껍질", val: "0" }
    ],
    lineBreak: false
  },
  {
    name: "q2",
    question: "전화 통화를 자제해야 하는 곳은?",
    options: [
      { text: "공원", val: "0" },
      { text: "영화관", val: "1" },
      { text: "놀이터", val: "0" },
      { text: "시장", val: "0" }
    ],
    lineBreak: false
  },
  {
    name: "q3",
    question: "비 오는 날 우산을 쓸 때 가장 주의해야 할 것은?",
    options: [
      { text: "바람에 뒤집히지 않게 잡기", val: "0" },
      { text: "뾰족한 끝이 다른 사람에게 향하지 않게 하기", val: "1" },
      { text: "바닥에 물 튀지 않게 걷기", val: "0" },
      { text: "우산 접을 때 손 끼이지 않게 하기", val: "0" }
    ],
    lineBreak: true
  }
];
shuffle(stage5Data);

var stage5Html = "";

for (var i = 0; i < stage5Data.length; i++) {
  var qItem = stage5Data[i];
  shuffle(qItem.options);

  stage5Html = stage5Html + "<b>" + (i + 1) + ". " + qItem.question + "</b> <span id='res" + (i + 1) + "'></span><br>";

  for (var k = 0; k < qItem.options.length; k++) {
    stage5Html = stage5Html +
      "<label><input type='radio' name='" + qItem.name + "' value='" + qItem.options[k].val + "'> " +
      circleNums[k] + " " + qItem.options[k].text + "</label> ";

    if (qItem.lineBreak == true && k < qItem.options.length - 1) {
      stage5Html = stage5Html + "<br>";
    }
  }

  if (i < stage5Data.length - 1) {
    stage5Html = stage5Html + "<hr>";
  }
}
document.getElementById('stage5Box').innerHTML = stage5Html;

function check5() {
  var a1 = document.querySelector('input[name="' + stage5Data[0].name + '"]:checked');
  var a2 = document.querySelector('input[name="' + stage5Data[1].name + '"]:checked');
  var a3 = document.querySelector('input[name="' + stage5Data[2].name + '"]:checked');

  if (a1 == null || a2 == null || a3 == null) {
    alert("3문제를 모두 선택해주세요!");
    return;
  }

  var score = 0;

  if (a1.value == "1") {
    document.getElementById("res1").innerText = " (O)";
    score = score + 1;
  } else {
    document.getElementById("res1").innerText = " (X)";
  }

  if (a2.value == "1") {
    document.getElementById("res2").innerText = " (O)";
    score = score + 1;
  } else {
    document.getElementById("res2").innerText = " (X)";
  }

  if (a3.value == "1") {
    document.getElementById("res3").innerText = " (O)";
    score = score + 1;
  } else {
    document.getElementById("res3").innerText = " (X)";
  }

  if (score == 3) {
    alert("3문제 모두 정답입니다! 다음 문제로 넘어갑니다.");
    setStageScore('stage5', 3);
    goNextStage();
  } else {
    document.getElementById("msg1").innerText = "3개 중 " + score + "개 정답입니다. 틀린 문제를 다시 풀어보세요!";
  }
}