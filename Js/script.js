const arr = [{
        "question":"1. What is Html?",
        "optionA":"Hyper text markup language",
        "optionB":"Hyper transfer Language",
        "optionC":"Hyper Markup Language",
        "optionD":" None",
        "answer":"Hyper text markup language",
},
{
        "question":"What SEO",
        "optionA":"Search Engine Optimization",
        "optionB":"Search Engine Optical",
        "optionC":"Search Engine Only",
        "optionD":"A and B",
        "answer":"Search Engine Optimization",
},
{
        "question":"What is CSS",
        "optionA":"Cascading Style Sheet",
        "optionB":"Cascading Style only",
        "optionC":"Category style sheet",
        "optionD":"A and B",
        "answer":"Cascading Style Sheet",

},
]
let i = 0;
let score = 0;
function nxt(){
    // alert("hello");

    let a = document.querySelectorAll('input[type="radio"]:checked');
    // console.log(a[0].value)
    if(arr[i].answer == a[0].value){
        // console.log("Same hai ")
    score = score +1;
    // console.log(score);
}
 else {
    // console.log("Same Nahi hai")
 }
 i = i+1;
 document.getElementById('question').innerHTML = `${arr[i].question}`
//  OptionA check
optionA.value = `${arr[i].optionA}`;
document.querySelector("#optionA + label").innerHTML = `${arr[i].optionA}`
//  OptionB check
optionB.value = `${arr[i].optionB}`;
document.querySelector("#optionB + label").innerHTML = `${arr[i].optionB}`
//  OptionC check
optionC.value = `${arr[i].optionC}`;
document.querySelector("#optionC + label").innerHTML = `${arr[i].optionC}`
//  OptionD check
optionD.value = `${arr[i].optionD}`;
document.querySelector("#optionD + label").innerHTML = `${arr[i].optionD}`

 document.querySelectorAll('input[type="radio"]').forEach((r)
  {
        r.checked = false;
 })

}

function pre(){
//      alert("hello")
        i = i-1
        if(i < 0){ 
        i = 0;
         alert("try Again")
        return;
        }
document.getElementById('question').innerHTML = `${arr[i].question}`
//  OptionA check
optionA.value = `${arr[i].optionA}`;
document.querySelector("#optionA + label").innerHTML = `${arr[i].optionA}`
//  OptionB check
optionB.value = `${arr[i].optionB}`;
document.querySelector("#optionB + label").innerHTML = `${arr[i].optionB}`
//  OptionC check
optionC.value = `${arr[i].optionC}`;
document.querySelector("#optionC + label").innerHTML = `${arr[i].optionC}`
//  OptionD check
optionD.value = `${arr[i].optionD}`;
document.querySelector("#optionD + label").innerHTML = `${arr[i].optionD}`
   }


