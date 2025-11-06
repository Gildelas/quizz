document.addEventListener("DOMContentLoaded", () => {

  const startBtn = document.getElementById("startBtn");
  const rulesScreen = document.getElementById("rules-screen");
  const startScreen = document.getElementById("start-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const goQuizBtn = document.getElementById("goQuizBtn");

  startBtn.addEventListener("click", () => {
      startScreen.classList.add("hidden");
      rulesScreen.classList.remove("hidden");
  });

  goQuizBtn.addEventListener("click", () => {
      rulesScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
  });

  const questions = [
    { id:1, type:"mcq", text:"QUAL JOGO É EXCLUSIVO DA SONY?", options:["HALO","GOD OF WAR","ZELDA","MARIO"], correct:"GOD OF WAR", points:10 },
    { id:2, type:"short", text:"QUAL É O NOME DA PROTAGONISTA DE HORIZON?", correct:"ALOY", points:12 },
    { id:3, type:"tf", text:"BLOODBORNE FOI FEITO PELA MESMA EMPRESA DE DARK SOULS.", correct:"VERDADEIRO", points:10 },
  ];

  let index = 0;
  let score = 0;
  const quizArea = document.getElementById("quiz-area");

  function loadQuestion(){
    const q = questions[index];
    document.getElementById("qNumber").textContent = index+1;
    document.getElementById("qTotal").textContent = questions.length;

    quizArea.innerHTML = `
      <div class="question">
        <strong>QUESTÃO ${index+1}</strong><br><br>
        ${q.text}
        <div class="options">
          ${ q.type==="mcq" ? q.options.map(o => `<label><input type="radio" name="q" value="${o}"> ${o}</label>`).join("") : "" }
          ${ q.type==="short" ? `<input id="shortInput" type="text">` : "" }
          ${ q.type==="tf" ? `
            <label><input type="radio" name="q" value="VERDADEIRO"> VERDADEIRO</label>
            <label><input type="radio" name="q" value="FALSO"> FALSO</label>` : "" }
        </div>
      </div>
    `;
  }

  document.getElementById("nextBtn").onclick = () => {
    let answer =
      document.querySelector("input[name='q']:checked")?.value ||
      document.getElementById("shortInput")?.value;

    if(!answer) return;

    if(answer.toUpperCase() === questions[index].correct.toUpperCase()){
      score += questions[index].points;
    }

    index++;
    if(index < questions.length){
      loadQuestion();
    } else {
      finishQuiz();
    }
  };

  document.getElementById("prevBtn").onclick = () => {
    if(index > 0){
      index--;
      loadQuestion();
    }
  };

  function finishQuiz(){
    document.getElementById("quiz-area").classList.add("hidden");
    document.getElementById("final-score").textContent = score;
    document.getElementById("final-screen").classList.remove("hidden");
  }

  document.getElementById("restartBtn").onclick = () => location.reload();

  loadQuestion();

});