function checkQuiz(){
  let score = 0;

  const correct = {
    q1:"b",
    q2:"a",
    q3:"c",
    q4:"b",
    q5:"a"
  };

  for(let q in correct){
    const answer = document.querySelector(`input[name=${q}]:checked`);
    if(answer && answer.value === correct[q]) score++;
  }

  document.getElementById("result").innerHTML =
  "Risultato: " + score + " / 5 risposte corrette.";
}
