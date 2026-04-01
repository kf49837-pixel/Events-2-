function showAlert() {
    alert("You clicked the link!");
}

function showMessage() {
    alert("Thanks for clicking the mobile image!");
}


/* STUDENT TABLE */

let students = [

["1","Ali","10"],
["2","Mark","9"],
["3","Sara","8"],
["4","Ahmed","7"],
["5","Zara","10"],
["6","Usman","6"],
["7","Hina","5"],
["8","Hamza","9"],
["9","Ayesha","8"],
["10","Bilal","7"]

];

let table = document.getElementById("studentTable");

students.forEach(student => {

let row = table.insertRow();

row.insertCell(0).innerHTML = student[0];
row.insertCell(1).innerHTML = student[1];
row.insertCell(2).innerHTML = student[2];

let btn = document.createElement("button");

btn.innerHTML = "Delete";

btn.className = "delete-btn";

btn.onclick = function() {

row.remove();

};

row.insertCell(3).appendChild(btn);

});


/* IMAGE HOVER CHANGE */

function changeImage(img){

img.src="https://images.hindustantimes.com/tech/rf/image_size_960x540/HT/p2/2018/04/19/Pictures/_9d54b4fa-43d1-11e8-a5d3-1ef93e3dfeed.jpg";

}

function resetImage(img){

img.src="https://m-cdn.phonearena.com/images/article/159212-wide-two_1200/Here-is-what-to-expect-from-the-Oppo-Reno-12-series-for-international-markets.jpg";

}


/* COUNTER APP */

let count = 0;

function increaseCounter(){

count++;

document.getElementById("counterValue").innerText = count;

}

function decreaseCounter(){

count--;

document.getElementById("counterValue").innerText = count;

}