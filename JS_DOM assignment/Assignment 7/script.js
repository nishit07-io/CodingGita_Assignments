let dis=document.getElementById('dis')
let inc=document.getElementById('inc')
let dec=document.getElementById('dec')
let reset=document.getElementById('reset')
let num=0;
inc.addEventListener("click",function(){
    
    num++
    dis.innerHTML=`${num}`
    if(num>=0){
        dis.style.color="green"
    }else{
        dis.style.color="red"
    }
    
})
dec.addEventListener("click",function(){
    num--
    dis.innerHTML=`${num}`
    if(num<0){
        dis.style.color="red"
    }else{
        dis.style.color="green"
    }
    
})
reset.addEventListener("click",function(){
    num=0

    dis.innerHTML=`${num}`
})
