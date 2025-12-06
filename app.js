let btn = document.querySelector('button');
let count = document.getElementById('count');
let bar = document.querySelector('.bar');
let a = 0;
let vh = 0;
btn.addEventListener('click', function(){


  let timer = setInterval(() => {
    if(81 > vh){
    bar.style.width = vh++ + 'vh';
      
      
    }
        count.innerHTML = a++ + '%';
        if(a >100){
            btn.innerHTML = 'downloaded'
            btn.style.opacity = 0.6
            btn.style.pointerEvents = 'none'
            clearInterval(timer)
        }
    },100);

})

