function shuffle(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

var stageOrder = ['page1', 'page2', 'stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'stage6', 'stage7', 'stage8'];
shuffle(stageOrder);
var currentStageIndex = 0;

var stageScores = {};
var totalScore = 0;
var circleNums = ["①", "②", "③", "④"];

document.getElementById(stageOrder[0]).classList.remove("hidden");
updatePrevButton();

function setStageScore(stageName, score) {
  stageScores[stageName] = score;

  var sum = 0;
  for (var key in stageScores) {
    sum = sum + stageScores[key];
  }
  totalScore = sum;
}

function updatePrevButton() {
  var prevBtn = document.getElementById("prevStageBtn");
  if (prevBtn) {
    if (currentStageIndex > 0) {
      prevBtn.classList.remove("hidden");
    } else {
      prevBtn.classList.add("hidden");
    }
  }
}

function goNextStage() {
  document.getElementById(stageOrder[currentStageIndex]).classList.add("hidden");
  currentStageIndex = currentStageIndex + 1;

  if (currentStageIndex < stageOrder.length) {
    document.getElementById(stageOrder[currentStageIndex]).classList.remove("hidden");
    updatePrevButton();
  } else {
    document.getElementById("prevStageBtn").classList.add("hidden");
    alert("모든 퀴즈가 끝났습니다!\n최종 점수: " + totalScore + "점 / 24점\n\n확인 버튼을 누르면 처음 화면으로 돌아갑니다.");
    location.reload();
  }
}

function goPrevStage() {
  if (currentStageIndex > 0) {
    document.getElementById(stageOrder[currentStageIndex]).classList.add("hidden");
    currentStageIndex = currentStageIndex - 1;
    document.getElementById(stageOrder[currentStageIndex]).classList.remove("hidden");
    updatePrevButton();
  }
}