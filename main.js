// var wakeuptime;
// var dstime;
// var sleeptime;
// var noon = 12;

// function showCurrentTime(){
//     var clock = document.getElementById('clock');

//     var currentTime = new Date();

//     var hours = currentTime.getHours();
//     var minutes = currentTime.getMinutes();
//     var seconds = currentTime.getSeconds();

//     var meridian = "AM";
//     if(hours >= noon){
//         meridian = "PM";
//     }

//     if(minutes<10){
//         minutes = "0" + minutes;
//     }
//     if(seconds<10){
//         seconds = "0" + seconds;
//     }

//     var clockTime = hours + ":" + minutes + ":" + seconds + " " + meridian;
//     clock.innerHTML = clockTime;

//     changeImage();
// }

// function changeImage(){
//     var time = new Date().getHours();
//     var imageHTML = document.getElementById("timeImage");
//     var image = "img/img_ds_clock.png"

//     if(time === wakeuptime){
//         image = "images/morning.gif";
//     }
//     if(time === dstime){
//         image = "images/class.gif";
//     }
//     if(time === sleeptime){
//         image = "images/night.gif";
//     }

//     imageHTML.src = image;
// } 

// function updateClock(){
//     wakeUpTimeSelector = document.getElementById('wakeUpTimeSelector');
//     wakeuptime = parseInt(wakeUpTimeSelector.value);

//     DsTimeSelector = document.getElementById('DsTimeSelector');
//     DsTime = parseInt(DsTimeSelector.value);

//     sleepTimeSelector = document.getElementById('sleepTimeSelector');
//     sleeptime = parseInt(sleepTimeSelector.value);
// }

// updateClock();

// var saveButton = document.getElementById("saveButton");
// saveButton.addEventListener("click",updateClock);

// setInterval(showCurrentTime,1000)

// ================= GLOBAL VARIABLES =================
var wakeuptime;
var dstime;
var sleeptime;
var noon = 12;


// ================= SHOW CURRENT TIME =================
function showCurrentTime() {


    var clock = document.getElementById("clock");


    var currentTime = new Date();


    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var seconds = currentTime.getSeconds();


    var meridian = "AM";

    if (hours >= noon) {
        meridian = "PM";
    }

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    var clockTime = hours + ":" + minutes + ":" + seconds + " " + meridian;
    clock.innerText = clockTime;

    changeImage();
}


// ================= CHANGE IMAGE =================
function changeImage() {

    var time = new Date().getHours();


    var imageHTML = document.getElementById("timeImage");

    var image = "img_ds_clock.png";


    if (time === wakeuptime) {
        image = "img_morning.gif";
        console.log("morning");
    }
    else if (time === dstime) {
        image = "img_class.gif";
        console.log("class");
    }
    else if (time === sleeptime) {
        image = "img_night.gif";
        console.log("night");
    }


    imageHTML.src = image;
}


// ================= UPDATE CLOCK =================
function updateClock() {

 
    var WakeUpTimeSelector = document.getElementById("wakeUpTimeSelector");
    wakeuptime = parseInt(WakeUpTimeSelector.value);

    var dsTimeSelector = document.getElementById("dsTimeSelector");
    dsTime = parseInt(dsTimeSelector.value);


    var sleepTimeSelector = document.getElementById("sleepTimeSelector");
    sleeptime = parseInt(sleepTimeSelector.value);

}


// ================= INITIAL CALL =================
updateClock();


// ================= SAVE BUTTON =================
var saveButton = document.getElementById("saveButton");
saveButton.addEventListener("click", updateClock);


// ================= RUN EVERY SECOND =================
setInterval(showCurrentTime, 1000);