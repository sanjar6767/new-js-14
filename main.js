let num = document.getElementById("num")

let btn = document.getElementById("btn")

let inp = document.getElementById("inp")

btn.addEventListener("click" , () =>{
    num.textContent = Number(num.textContent) + Number(inp.value)
})
