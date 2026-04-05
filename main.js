const bill=document.getElementById("bill")
const people=document.getElementById("people")

const tipAmountDisplay= document.querySelector(".tip-amount")
const totalAmountDisplay=document.querySelector(".total-amount")
const reset = document.querySelector(".reset-btn")
const tips = [...document.querySelectorAll(".tip-label")]
let billValue=0;
let peopleValue=0;
let tippValue=0;


bill.addEventListener("input",()=>{
    const num=Number(bill.value)
    if(num<0) {
        bill.value=""
        billValue=0
    }else{
        billValue=num
    }
    console.log(num)
    calculate();
})

people.addEventListener("input",()=>{



    const num=Number(people.value)
    if(num<0){
        people.value="";
        peopleValue=0;

    }else{
        peopleValue=num;
    }

    console.log(num)
    calculate();
})

function calculate(){
  if(peopleValue <=0 || billValue<=0) return;
    
const tipAmount=billValue*tippValue/peopleValue
const total=(billValue+billValue*tippValue)/peopleValue
tipAmountDisplay.textContent=`$${tipAmount.toFixed(2)}`
totalAmountDisplay.textContent=`$${total.toFixed(2)}`


}


    reset.addEventListener("click",()=>{
        tipAmountDisplay.textContent="$0.00"
        totalAmountDisplay.textContent="$0.00"
         billValue = 0;
    peopleValue = 0;
    tippValue = 0;

    bill.value = "";
    people.value = "";
    })

    

for(let i=0;i<tips.length;i++){
    const radio=tips[i].querySelector('input')
    radio.addEventListener('input',()=>{
        console.log(radio.value)
        tippValue=Number(radio.value)
        calculate()
    })
}
