const sound = new Audio("click.mp3");

document.querySelector("button").onclick = ()=>{
    sound.play();
}