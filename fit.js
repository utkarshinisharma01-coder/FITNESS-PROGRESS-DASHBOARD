function calculate(){

let weight=parseFloat(document.getElementById("weight").value);

let height=parseFloat(document.getElementById("height").value)/100;

let water=parseFloat(document.getElementById("water").value);

let steps=parseFloat(document.getElementById("steps").value);

if(isNaN(weight)||isNaN(height)||isNaN(water)||isNaN(steps)){

alert("Please fill all fields");

return;

}

let bmi=(weight/(height*height)).toFixed(1);

let status="";

if(bmi<18.5){

status="Underweight";

}

else if(bmi<25){

status="Normal";

}

else if(bmi<30){

status="Overweight";

}

else{

status="Obese";

}

let calories=(steps*0.04).toFixed(0);

document.getElementById("bmi").innerHTML="BMI : "+bmi;

document.getElementById("status").innerHTML="Status : "+status;

document.getElementById("calories").innerHTML="Calories Burned : "+calories+" kcal";

let progress=Math.min((steps/10000)*100,100);

document.getElementById("progress").style.width=progress+"%";
}