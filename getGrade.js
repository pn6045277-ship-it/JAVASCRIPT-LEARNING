import { myStudent } from "./student.js";
export function newGrades(mark) {
  if(mark >= 80){
    return "A";
  }
  else if (mark >= 60){
    return "B";
  }
  else if(mark >= 40){
    return "C";
  }
  else{
    return "D";
  }
}
