

let btns = document.querySelectorAll(".btns");
let inp = document.querySelector("input");
for(let btn of btns){
btn.addEventListener("click",()=>{
    inp.value = btnValue(btn);
});

}

function btnValue(btn){
    if(btn.innerText == "AC"){
       return inp.value.slice(0,0);
       
    } else if(btn.innerText == "del"){
        let del = inp.value.slice(0,-1); 
        return del;
    }else if(btn.innerText == "="){
        return showAns(inp.value);
    }
    else{
        inp.value +=  btn.innerText;
        return inp.value;
    }
}
function showAns(val){
    // let num;
    // let i =0;
    while(val.length != 1){
        for(let i=0; i<val.length; i++){
            if(val[i] == "*"){
            let n1 = parseInt(val[i-1]);
            let n2 = parseInt(val[i+1]);
            num = n1 * n2;
            val = val.substring(0,i-1) + num + val.substring(i+2,val.length);
           
        }
        } 
         for(let i=0; i<val.length; i++){
            if(val[i] == "/"){
            let n1 = parseInt(val[i-1]);
            let n2 = parseInt(val[i+1]);
            num = n1 * n2;
            val = val.substring(0,i-1) + num + val.substring(i+2,val.length);
           
        }
        } for(let i=0; i<val.length; i++){
            if(val[i] == "%"){
            let n1 = parseInt(val[i-1]);
            let n2 = parseInt(val[i+1]);
            num = n1 * n2;
            val = val.substring(0,i-1) + num + val.substring(i+2,val.length);
           
        }
        }
        for(let i=0; i<val.length; i++){
            if(val[i] == "+"){
            let n1 = parseInt(val[i-1]);
            let n2 = parseInt(val[i+1]);
            num = n1 * n2;
            val = val.substring(0,i-1) + num + val.substring(i+2,val.length);
           
        }
        }for(let i=0; i<val.length; i++){
            if(val[i] == "-"){
            let n1 = parseInt(val[i-1]);
            let n2 = parseInt(val[i+1]);
            num = n1 * n2;
            val = val.substring(0,i-1) + num + val.substring(i+2,val.length);
           
        }
        }
    }
    return val;
}
