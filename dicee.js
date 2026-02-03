
var images = ["dice1.png","dice2.png","dice3.png","dice4.png","dice5.png","dice6.png"]

function diceChange(){



var n1 = Math.floor(Math.random() * images.length)
var n2 = Math.floor(Math.random() * images.length)

var newImages1 = images[n1]
var newImages2 = images[n2] 

document.querySelectorAll('img')[0].setAttribute('src', newImages1) ; 
document.querySelectorAll('img')[1].setAttribute('src', newImages2) ; 
 
if (newImages1 > newImages2){
    document.querySelector('h1').innerHTML = "Player1 WON";
}
else if (newImages1 < newImages2 ){
    document.querySelector('h1').innerHTML = "Player2 WON";
}
else{
    document.querySelector('h1').innerHTML = "DRAW";
}

return(newImages1,newImages2)

}
diceChange();

document.querySelector('button').onclick = (diceChange);





