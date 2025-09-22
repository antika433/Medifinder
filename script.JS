let slide = document.querySelectorAll(".patientReview");
let card = document.querySelectorAll(".card");
let count = 0;

slide.forEach(function(slides, index){
    slides.style.left=`${index * 100}%`
})

function myFun(){
    slide.forEach(function(curVal){
        curVal.style.transform=`translateX(-${count * 100}%)`
    })
}
setInterval(function(){
    count++;
    if(count == slide.length){
        count=0;
    }
    myFun()
}, 2000)

card.forEach(function(cards){
    cards.addEventListener("click", function(){
        console.log(cards.firstElementChild.src);
        document.querySelector(".content").style.display="block"
       document.querySelector(".contentDetail").innerHTML=`
        <img src=${cards.firstElementChild.src}>
        <div>
            <h1>DR Alexa Zoan</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore temporibus labore perspiciatis ut ab beatae error. Perspiciatis ratione eos id minus reiciendis!</p>
        </div>
        <button id="closeBtn">X</button>
        `

        let closeBtn = document.getElementById("closeBtn");
        closeBtn.addEventListener("click", function(){
            document.querySelector(".content").style.display="none"
        })
    })
})

let connectBtn = document.getElementById("connectBtn");

connectBtn.addEventListener("click", function(){
    let email = document.getElementById("email");
    let pass = document.getElementById("password");

    if(email.value == "" && pass.value ==  ""){
        alert("Please Enter Detail")
    }else{
        alert("You Logged In")
        email.value="";
        pass.value="";
    }
})

// Show More buttons redirect to new pages
document.getElementById('doctorShowMoreBtn').addEventListener('click', function() {
    window.location.href = "doctors.html";
});

document.getElementById('specialityShowMoreBtn').addEventListener('click', function() {
    window.location.href = "specialities.html";
});



