let display = document.getElementById("display");
display.value = 0
function appendVal(value){
    if(display.value == 0 || display.value == "Invalid"){
        clearVal();
    }
    display.value = display.value + value
}

function clearVal(){
    display.value = "";
}

function removeLast(){
    display.value = display.value.slice(0,-1)
}

function calculate(){
    try{
        display.value = eval(display.value)
    }catch(error){
        display.value = "Invalid"
        console.log(error)
    }
}