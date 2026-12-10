var page1Score = 0;
var words = ['탭', '텝', '팁', '톱', '텁', '탑', '텝', '탭', '텝', '팁', '탭', '텝'];
shuffle(words);

var table = document.getElementById('wordTable');
var tableHtml = "";
var wordIndex = 0;

for (var r = 0; r < 3; r++) {
  tableHtml = tableHtml + "<tr>";
  for (var c = 0; c < 4; c++) {
    tableHtml = tableHtml + "<td onclick='toggleCell(this)'>" + words[wordIndex] + "</td>";
    wordIndex = wordIndex + 1;
  }
  tableHtml = tableHtml + "</tr>";
}
table.innerHTML = tableHtml;

function toggleCell(cell) {
  if (cell.className == 'selected') {
    cell.className = '';
  } else {
    cell.className = 'selected';
  }
}

function checkResult() {
  var cells = table.getElementsByTagName('td');
  var resultDiv = document.getElementById('result1');
  var nextBtn = document.getElementById('nextBtn');
  var tepCount = 0;
  var hasWrong = false;

  for (var i = 0; i < cells.length; i++) {
    if (cells[i].className == 'selected') {
      if (cells[i].innerText == '텝') {
        tepCount = tepCount + 1;
      } else {
        hasWrong = true;
      }
    }
  }

  if (hasWrong == true) {
    resultDiv.style.color = '#e03131';
    resultDiv.innerText = "'텝'이 아닌 다른 글자가 선택되었습니다. 다시 선택해 주세요!";
    nextBtn.style.display = 'none';
  } else if (tepCount == 0) {
    resultDiv.style.color = '#e03131';
    resultDiv.innerText = "글자를 선택해 주세요!";
    nextBtn.style.display = 'none';
  } else {
    resultDiv.style.color = '#1971c2';
    resultDiv.innerText = "찾은 '텝'의 개수: " + tepCount + "개";
    page1Score = tepCount;
    setStageScore('page1', page1Score); 
    nextBtn.style.display = 'inline-block';
  }
}

function goNextPage() {
  goNextStage();
}