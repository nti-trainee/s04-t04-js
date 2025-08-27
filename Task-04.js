var studentName = "أحمد"; 

var studentGPA = 3.5;

function yourResult(name) {
  let resultMessage;
  if (studentGPA < 3) {
    resultMessage = `انه سقط في الامتحان`;
  } else {
    resultMessage = `انه ناجح`;
  }

  return resultMessage;
}


console.log(yourResult(studentName));
