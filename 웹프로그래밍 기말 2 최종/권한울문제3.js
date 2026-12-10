var shadowData = [
  { img: "https://img.magnific.com/premium-vector/hat-icon-vector-illustration-flat-design-man-womens-hat-icon_639725-2644.jpg?semt=ais_hybrid&w=740&q=80", ans: "모자" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNjzKl8BaqhiV3QdyxYCznLVVmLxKuFNTVhDB5fRdRiw&s=10", ans: "나비" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT2WwA_15o_MvSe24DWM8Y2cKlMyrVfkiUKNn1dlSMy4ISOzA26DziVAA&s=10", ans: "나무" }
];
shuffle(shadowData);

var shadowHtml = "";
for (var i = 0; i < shadowData.length; i++) {
  shadowHtml = shadowHtml +
    "<div class='shadow-item'>" +
    "<img src='" + shadowData[i].img + "' width='100'>" +
    "<p>" + (i + 1) + "번. 무엇일까요?</p>" +
    "<input id='answer" + i + "' type='text'>" +
    "<span id='result" + i + "'></span>" +
    "</div>";
}
document.getElementById('shadowContainer').innerHTML = shadowHtml;

function check3() {
  var count = 0;

  for (var i = 0; i < 3; i++) {
    var user = document.getElementById("answer" + i).value.trim();

    if (user == shadowData[i].ans) {
      document.getElementById("result" + i).innerText = " O";
      count = count + 1;
    } else {
      document.getElementById("result" + i).innerText = " X";
    }
  }

  document.getElementById("result3").innerText = count + "개 정답입니다.";

  if (count == 3) {
    setStageScore('stage3', 3);
    document.getElementById("next").classList.remove("hidden");
  } else {
    document.getElementById("next").classList.add("hidden");
  }
}

function goNext() {
  goNextStage();
}