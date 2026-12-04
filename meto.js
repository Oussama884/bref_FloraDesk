
async function meteo () {
    let InputMeteo=document.getElementById("Recherch-meteo")
 
        let ville=InputMeteo.value 
        console.log(ville)
        const loader=document.getElementById("loader")
        loader.style.display="block"
        try{ 
      
                     let res=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json `)
                     loader.style.display="none"

                    const data=await res.json()
             
                    console.log(data.results)
                    let  {name,latitude,longitude}=data.results[0]
                  
                    let city=document.getElementById("vile")
                    city.textContent=name
                  
            
                     console.log(name)
                    console.log(latitude)
                    console.log(longitude)
                
            
               
                let res2=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,rain`)
               
                const data2=await res2.json()
                console.log(data2)
                if(data.name===undefined){
                    console.log("errororo")
                }

                let {temperature_2m,rain,wind_speed_10m}=data2.current

                let temperature=document.getElementById("température")
                temperature.textContent=temperature_2m+"°C"
                console.log("temeparature"+temperature_2m)
                let condition=document.getElementById("condition")
                    let paragrapsh=document.createElement("p")
                if(temperature_2m>30){
                    
                    paragrapsh.textContent=" Évitez le soleil aux heures chaudes et buvez beaucoup d'eau."
                    paragrapsh.className="text-[50px] font-bold text-red-400 "
                    condition.replaceChildren()
                    condition.appendChild(paragrapsh)
                }
                else if(temperature<10){
                    paragrapsh.textContent="Habillez-vous chaudement et évitez les longues expositions au froid"
                    paragrapsh.className="text-[50px] font-bold text-red-400 "
                    condition.replaceChildren()
                    condition.appendChild(paragrapsh)

                }
    
                else if(rain===0){
                  
                    paragrapsh.textContent="Faible risque de pluie, profitez de vos activités extérieures"
                    paragrapsh.className="text-[50px] font-bold text-red-400 "
                    condition.replaceChildren()
                    condition.appendChild(paragrapsh)
                }
                else{
                    paragrapsh.textContent=""
                }

                let Rain=document.getElementById("rain")
                console.log("rain"+rain)
                Rain.textContent=rain+"%"
    
                let Vent=document.getElementById("vent")
             
                Vent.textContent=wind_speed_10m+"km/h"
                console.log("vent"+wind_speed_10m)


                console.log(data2)
        }  
        catch(e){
            console.log("error"+e)
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "le ville se trouve pas",
                footer: "<a href=\"#\">Why do I have this issue?</a>"
              });
        
      

        console.log("ville pas trouve")
     }
}
let btnRechrech=document.getElementById("Recherch_btn")

btnRechrech.addEventListener("click",meteo)
