let input2 = document.querySelector("#InputText2")
let input1 = document.querySelector("#InputText1")
let chart1 = document.querySelector(".chart1")
let chart2 = document.querySelector(".chart2")
let btn1 = document.querySelector(".Btn1")
let btn2 = document.querySelector(".Btn2")



btn1.addEventListener("click", () => {
    let one = input1.value.trim()

    if (!one) return;

    chart1.innerHTML += `  <div class="man">
            <div class="curve">
              <span>I</span>
            <h1>${one}</h1>
            </div>
            <i class="fa-solid fa-check-double"></i>
          </div>`
    chart2.innerHTML += `  <div class="man">
            <div class="curve">
              <span  class=change>I</span>
            <h1>${one}</h1>
            </div>
            <i class="fa-solid fa-check-double"></i>
          </div>`


    input1.value = ""



})





btn2.addEventListener("click", () => {
    let two = input2.value.trim()

    chart2.innerHTML += `  <div class="man">
            <div class="curve">
              <span style="background-color: purple; class="change">D</span>
            <h1>${two}</h1>
            </div>
            <i  class="fa-solid fa-check-double"></i>
          </div>`


    
    chart1.innerHTML += ` <div class="man">
            <div class="curve">
              <span  style="background-color: purple; class="change">D</span>
            <h1>${two}</h1>
            </div>
            <i class="fa-solid fa-check-double"></i>
          </div>`



    input2.value = ""

})