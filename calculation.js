import { myStudent } from './student.js';

export function getAverage(marks){
  let totalMarks = 0;
  for(let i = 0; i< marks.length;i++){
    totalMarks += marks[i];
  }
  return totalMarks/marks.length;
}