const score = 78;
const passingGrade = 60;
if (score >= passingGrade) {
    console.log("congratulations! You passed. Your score: " + score);
}   else {
    console.log("Sorry, you failed. Your score:" + score + ". you needed at least " + passingGrade);
}
if (score >= 80) {
    console.log("Grade: A");
}   else if (score >= 70) {
    console.log("Grade: B");
}   else if (score >= 60) {
    console.log("Grade: C");
}   else {
    console.log("Grade: F");
}