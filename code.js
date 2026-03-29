function checkqustion1() {
console.log("Checking");
let correctAnswer = "1993";
let input = document.querySelector("#Qustion1Input");
let guess = input.value;
if(guess == correctAnswer) {
document.querySelector("#Qustion1result").textContent = "Correct";
score +=1;
    document.querySelector("#scoreText").textContent = "Score" + score;

}
else {
    document.querySelector("#Qustion1result").textContent = "Wrong";

}
}
    function checkqustion2() {
      console.log("Checking");
      let correctAnswer = "DOS";
      let input = document.querySelector("#Qustion2Input");
      let guess = input.value;
      if(guess == correctAnswer) {
        document.querySelector("#Qustion2result").textContent = "Corect";
        score +=1;
document.querySelector("#scoreText").textContent = "Score" + score;

      } 
      else {
        document.querySelector("#Qustion2result").textContent = "Wrong";
      }     

      
    }
    function checkqustion3() {
        let correctAnswer = "Id Software";
        let input = document.querySelector("#Qustion3Input")
        let guess = input.value;
        if(guess == correctAnswer) {
            document.querySelector("#Qustion3result").textContent = "Correct";
            score +=1;
document.querySelector("#scoreText").textContent = "Score" + score;
        }
        else {
            document.querySelector("#Qustion3result").textContent = "Wrong";
        }
        
    }
    function checkqustion4() {
      let correctAnswer = "Famicom"
      let input = document.querySelector("#Qustion4Input")
      let guess = input.value;
      if(guess == correctAnswer) {
        document.querySelector("#Qustion4result").textContent = "Correct";
        score +=1;
document.querySelector("#scoreText").textContent = "Score" + score;
      }
      else {
        document.querySelector("#Qustion4result").textContent = "Wrong";
      }
    }

    function checkqustion5() {
      let correctAnswer = "1985"
      let input = document.querySelector("#Qustion5Input")
      let guess = input.value;
      if(guess == correctAnswer) {
        document.querySelector("#Qustion5results").textContent = "Correct";
        score +=1;
document.querySelector("#scoreText").textContent = "Score" + score;
      }
else {
  document.querySelector("#Qustion5results").textContent = "Wrong";
}

    }
let score = 0;