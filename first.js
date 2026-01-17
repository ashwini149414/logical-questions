console.log(" Well come js");
//reverse string
let str="hello";
let reversed="";
for(let i=str.length-1; i>=0; i--){
    reversed +=str[i];
}

console.log(reversed);
let arr=[10,29,38,45];
console.log(Math.max(...arr));