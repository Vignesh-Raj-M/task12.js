 
let score = 85; 
let grade;
grade = (score >= 90 && score <= 100) ? "A" :
        (score >= 75 && score < 90) ? "B" :
        (score >= 50 && score < 75) ? "C" : "D";

switch (grade) {
    case "A":
        console.log("Excellent! Grade A");
        break;
    case "B":
        console.log("Good! Grade B");
        break;
    case "C":
        console.log("Needs improvement! Grade C");
        break;
    default:
        console.log("Fail");
}