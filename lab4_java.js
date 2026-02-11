// // Exercise 2
// const mycolor = ["Red", "Perple", "Green", "White", "Black"];
// let len = mycolor.length;
// let store = "";
// for (let i = 0; i < len; i++) {
//   store += mycolor[i];
//   if (i < len - 1) {
//     store += ", ";
//   }
// }
// console.log('"' + store + '"');

// Exercise 3
// const d = new Date();
// let hour = d.getHours();
// let message = "";
// if (hour < 12) {
//   message = "Good Morning";
// } else if (hour > 12 && hour < 18) {
//   message = "Good Afternoon";
// } else {
//   message = "Good Night";
// }

// document.getElementById("show").innerHTML = message;

// Exercise 4
function encrypt() {
  let text = document.getElementById("encText").value;
  let shift = parseInt(document.getElementById("encShift").value);
  let result = "";

  for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (char.match(/[a-z]/i)) {
      let code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        result += String.fromCharCode(((code - 65 + shift) % 26) + 65);
      } else if (code >= 97 && code <= 122) {
        result += String.fromCharCode(((code - 97 + shift) % 26) + 97);
      }
    } else {
      result += char;
    }
  }

  document.getElementById("encResult").textContent = result;
}

function decrypt() {
  let text = document.getElementById("decText").value;
  let shift = parseInt(document.getElementById("decShift").value);
  let result = "";

  for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (char.match(/[a-z]/i)) {
      let code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        result += String.fromCharCode(((code - 65 - shift + 26) % 26) + 65);
      } else if (code >= 97 && code <= 122) {
        result += String.fromCharCode(((code - 97 - shift + 26) % 26) + 97);
      }
    } else {
      result += char;
    }
  }

  document.getElementById("decResult").textContent = result;
}

// End Exercise 4
