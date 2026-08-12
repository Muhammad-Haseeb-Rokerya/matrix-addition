const matrix1 = [
[2, 4, 5, 90],
[6, 3, 9, 5],
[3, 4, 5, 6],
[37, 8, 3, 0]
]
const matrix2 = [ 

[ 5, 23, 81,  2],
[ 6, 52, 19, 47],
[69, 31, 40, 77],
[19, 65, 73, 6],

]
let result = [];

for (let row = 0; row < matrix1.length; row++) {
  let rowResult = [];
  
  for (let col = 0; col < matrix1[row].length; col++) {
    let sum = matrix1[row][col] + matrix2[row][col];
    rowResult.push(sum);
  }
  
  result.push(rowResult);
}
console.log(result)