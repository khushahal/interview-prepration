/***
 * 
 * 
 * 
 * Your are given a 2-D array of characters. There is a hidden message in it.

I B C A L K A
D R F C A E A
G H O E L A D
The way to collect the message is as follows

start at top left
move diagonally down right
when cannot move any more, try to switch to diagonally up right
when cannot move any more, try switch to diagonally down right, repeat 3
stop when cannot neither move down right or up right. the character on the path is the message
for the input above, IROCLED should be returned.

notes

if no characters could be collected, return empty string


 */

function decode(message) {
  // your code here

  console.log(" inside method ", message);

  // base case
  if (message.length === 0 || message[0].length === 0) {
    return "";
  }

  let result = "";
  let i = 0;
  let j = 0;

  while (message.length > i && message[0].length > j) {
    let val = message[i][j];
    if (message.length-1 > i) {
        i++;
        j++;
      } else {
        i--;
        j++;
    }
    
    
    if (val) {
      result += val;
    } 
  }

  return result;
}

console.log(
  "decode ",
  decode([
    ["I", "B", "C", "A", "L", "K", "A"],
    ["D", "R", "F", "C", "A", "E", "A"],
    ["G", "H", "O", "E", "L", "A", "D"],
  ])
); // IROCLED
