const ball  = document.getElementById('ball');
document.addEventListener('keydown',keyTouch)
document.addEventListener('keyup',keyToucher)
let position = 0 ;
function keyTouch(e){

if(e.code === 'ArrowLeft' )
    {position = position - 10;
}
if(e.code === 'ArrowRight' )
    {position = position + 10;
}
if(e.code === 'ArrowUp' )
    {position = position - 10;
}
if(e.code === 'ArrowDown' )
    {position = position + 10;
}
if(position < 0){
    position = 0;
}
refresh()
}
function refresh(){
    ball.style.left = position + 'px';
    ball.style.top = position + 'px';
}
function keyToucher(){
    ball.style.backgroundColor = 'red';
}
/*gets the ball moving across the screen 
*/