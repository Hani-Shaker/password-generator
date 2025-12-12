const input = document.querySelector("input");
const generate = document.getElementById("generate");
const password = document.getElementById("password");
const selection = document.querySelector(".selection");
const selection2 = document.querySelector(".selection-2");

var selector = []



function filter() {
    if (selection.value === "Only Numbers") {
        selector = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    }else if(selection.value === "Numbers And Symbols Only"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "!", "@", "#", "$", "%", "^", "&", "*", "(", ")"]
    }else if(selection.value === "Numbers And Litters Only" && selection2.value === "Uppercase and Lowercase"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    }else if(selection.value === "Numbers And Litters Only" && selection2.value === "Only Uppercase"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
    }else if(selection.value === "Numbers And Litters Only" && selection2.value === "Only Lowercase"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    }else if(selection.value === "Numbers And Litters And Symbols" && selection2.value === "Uppercase and Lowercase"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, "!", "@", "#", "$", "%", "^", "&", "*", "(", ")" ,"A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    }else if(selection.value === "Numbers And Litters And Symbols" && selection2.value === "Only Uppercase"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, "!", "@", "#", "$", "%", "^", "&", "*", "(", ")" ,"A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
    }else if(selection.value === "Numbers And Litters And Symbols" && selection2.value === "Only Lowercase"){
        selector = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    }else if (selection.value === "Litters And Symbols Only" && selection2.value === "Only Uppercase"){ 
        selector = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
    }else if (selection.value === "Litters And Symbols Only" && selection2.value === "Only Lowercase"){ 
        selector = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    }else if (selection.value === "Litters And Symbols Only" && selection2.value === "Uppercase and Lowercase"){ 
        selector = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    }else{
        selector = [0,1,2,3,4,5,6,7,8,9,"!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
    }
}


generate.addEventListener("click", () => {
    filter();
    // console.log(selector);
    password.innerHTML = generatePassword(input.value, selector);
});





const generatePassword = (length, Selector) => {
    let password = "";
    length = length || 8;
    for (let i = 0; i < length; i++) {
        let random = Math.floor(Math.random() * Selector.length);
        password += Selector[random];
    }
    // console.log(password);
    return password;
}
















selection.addEventListener("click", () => {
    if (selection.value === "Numbers And Litters And Symbols" || selection.value === "Litters And Symbols Only" || selection.value === "Numbers And Litters Only"){
        document.querySelector(".selection-2").style.display = "block";
    }else{
        document.querySelector(".selection-2").style.display = "none";
    }
})

function copyText() {
  navigator.clipboard.writeText(password.innerHTML);
  alert("Copied!");
}
