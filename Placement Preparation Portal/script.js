function login(){

    let name = document.getElementById("name").value;

    if(name==""){
        alert("Enter Name");
        return;
    }

    localStorage.setItem("student",name);

    window.location="dashboard.html";
}

function submitTest(){

    let score = 0;

    let q1 =
    document.querySelector('input[name="q1"]:checked');

    let q2 =
    document.querySelector('input[name="q2"]:checked');

    let q3 =
    document.querySelector('input[name="q3"]:checked');

    let q4 =
    document.querySelector('input[name="q4"]:checked');

    let q5 =
    document.querySelector('input[name="q5"]:checked');

    let q6 =
    document.querySelector('input[name="q6"]:checked');

    let q7 =
    document.querySelector('input[name="q7"]:checked');

    let q8 =
    document.querySelector('input[name="q8"]:checked');

    let q9 =
    document.querySelector('input[name="q9"]:checked');

    let q10 =
    document.querySelector('input[name="q10"]:checked');

    if(q1 && q1.value=="10")
        score++;

    if(q2 && q2.value=="15")
        score++;

    if(q3 && q3.value=="EPH")
        score++;

    if(q4 && q4.value=="5")
        score++;

    if(q5 && q5.value=="25")
        score++;

    if(q6 && q6.value=="Kiran")
        score++;

    if(q7 && q7.value=="50")
        score++;

    if(q8 && q8.value=="Thursday")
        score++;

    if(q9 && q9.value=="I")
        score++;

    if(q10 && q10.value=="5")
        score++;

    localStorage.setItem("score", score);

    window.location = "result.html";
}

function viewScore(){

    document.getElementById("score").innerHTML =
    "Previous Score : " +
    localStorage.getItem("score");
}

let time = 60;

if(document.getElementById("timer")){

setInterval(function(){

    time--;

    document.getElementById("timer").innerHTML =
    time;

    if(time==0){
        submitTest();
    }

},1000);

}