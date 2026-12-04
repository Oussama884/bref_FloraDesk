 export function form1(){

let inputs=document.querySelectorAll(".input-form")
console.log(inputs)
inputs.forEach(input=>{
    input.addEventListener("input",()=>{
        console.log(input.value)
        if(input.value.trim()===""){
            input.nextElementSibling.textContent="le champ est obligatoire"
        }
      
        else  if(input.dataset.id==="name" &&    !/^[a-zA-Z\s'-]+$/.test(input.value)){
               input.nextElementSibling.textContent=`le champ ${input.dataset.id} est invalide`
        }
        else if(input.dataset.id==="scientificName" && ! /^[a-zA-Z\s'-]+$/.test(input.value)){
            input.nextElementSibling.textContent=`le champ ${input.dataset.id} est invalide`
        }
        else if(input.dataset.id==="price" && ! /^[0-9]+(\.[0-9]+)?$/.test(input.value)){
            input.nextElementSibling.textContent=`le champs ${input.dataset.id} est invalide`
        }
        else if(input.dataset.id==="quantity" && ! /^[0-9]+(\.[0-9]+)?$/.test(input.value) ){
             input.nextElementSibling.textContent=`le champs ${input.dataset.id} est invalide`

        }
        else{
            input.nextElementSibling.textContent=""
        }
    
           
        })
    })
}
form1()



