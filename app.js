
import { form1 } from "./formuler.js";

function affichage(resultat) {

    const card = document.getElementById("cards");
   
   
    card.className = "flex flex-wrap gap-6 p-4";

    card.innerHTML = "";

    resultat.forEach(res => {

        let article = document.createElement("article");
        article.className = "border-[2px] w-full md:w-[32%] rounded-xl border-gray-200";

        if (res.quantity <= 5) {
            let badge = document.createElement("p");
            badge.textContent = "Stock critique";
            badge.className = "flex justify-center bg-[#DC2626] rounded-xl text-white p-2";
            article.appendChild(badge);
        }

        let img = document.createElement("img");
        img.src = res.image;
        img.className = "h-80 w-full rounded-xl object-cover";

        let name = document.createElement("div");
        name.className = "p-6";

        let Name = document.createElement("p");
        Name.textContent = res.name;
        Name.className = "font-bold";

        let scientificName = document.createElement("p");
        scientificName.textContent = res.scientificName;
        scientificName.className = "font-light";

        let category = document.createElement("p");
        category.textContent = res.category;
        category.className = "bg-green-100 text-green-700 rounded-xl p-2 w-fit mt-3";

        name.appendChild(Name);
        name.appendChild(scientificName);
        name.appendChild(category);

        let info = document.createElement("div");
        info.className = "flex gap-2 flex-col p-6";

        let infoTitre = document.createElement("div");
        infoTitre.className = "flex justify-between";

        let stock = document.createElement("p");
        stock.textContent = "En stock";
        stock.className = "font-light";

        let Prix = document.createElement("p");
        Prix.textContent = "Prix unitaire";
        Prix.className = "font-light";

        infoTitre.appendChild(stock);
        infoTitre.appendChild(Prix);

        let valueInfo = document.createElement("div");
        valueInfo.className = "flex justify-between";

        let valueStock = document.createElement("p");
        valueStock.textContent = res.quantity + " plantes";
        valueStock.className = "font-bold";

        let vluePrix = document.createElement("p");
        vluePrix.textContent = res.price + " DH";
        vluePrix.className = "font-bold";

        valueInfo.appendChild(valueStock);
        valueInfo.appendChild(vluePrix);

        info.appendChild(infoTitre);
        info.appendChild(valueInfo);

        let divBtn = document.createElement("div");
        divBtn.className = "flex justify-around p-3 gap-3";
        
        let btnModifier = document.createElement("button");
        btnModifier.type = "button";
        btnModifier.className = "modifer border-[2px] w-60 rounded-xl border-gray-200 p-2";
        btnModifier.textContent = "✏ Modifier";
        btnModifier.id = res.id;
        btnModifier.dataset.id = res.id;
        
        let btnSupprimer = document.createElement("button");
        btnSupprimer.type = "button";
        btnSupprimer.className = "supprimer border-[2px] w-60 rounded-xl border-gray-200 p-2 text-[#DC2626]";
        btnSupprimer.textContent = "🗑 Supprimer";
        btnSupprimer.id = res.id;
        btnSupprimer.dataset.id = res.id;
        divBtn.appendChild(btnModifier);
        divBtn.appendChild(btnSupprimer);

        article.appendChild(img);
        article.appendChild(name);
        article.appendChild(info);
        article.appendChild(divBtn);

        card.appendChild(article);
        statique()
    
    });
   
  
}
let plants=[]
async function getData(){
    try{
         let res=await  fetch("./plants.json")
         let data= await res.json()
         plants=[...data.plants]
         let tri=document.getElementById("tri-option")
        tri.addEventListener("change", ()=>{
            let motTri=tri.value
            console.log(motTri)
            if(motTri==="Prix croissante"){
                console.log("yes")
                    
                     let triCroissante=plants.sort((a,b)=>a.price-b.price)
                     console.log(triCroissante)
                        affichage(triCroissante)
                      }
            if(motTri==="Prix décroissant"){
                console.log("yes")
                let triDeCroissante=plants.sort((a,b)=> b.price-a.price)
                affichage(triDeCroissante)
            }
            if(motTri==="Quantité croissante"){
                console.log("yes")
                let triQuntiteCroissante=plants.sort((a,b)=>a.quantity-b.quantity)
            affichage(triQuntiteCroissante)
            }
            if(motTri==="Quantité décroissante"){
                let triQuntiteDecroissante=plants.sort((a,b)=>b.quantity-a.quantity)
                affichage(triQuntiteDecroissante)
            }
            if(motTri==="Nom A - Z"){
                console.log("yes")
                let TriNameCroissante=plants.sort((a, b) => a.name.localeCompare(b.name))
                console.log(TriNameCroissante)
                affichage(TriNameCroissante)

            }
            if(motTri==="Nom Z - A"){
                console.log("yes")
                let triNameDecroissante=plants.sort((a,b)=>b.name.localeCompare(a.name))
                affichage(triNameDecroissante)
            }
            else{
                affichage(plants)
              
            }

        })
        let recherch=document.getElementById("serch")
        recherch.addEventListener("input",()=>{
            let mot=recherch.value.toLowerCase()
            console.log(mot)
            let Serche=plants.filter(el=>{
                return el.name.toLowerCase().includes(mot) || el.scientificName.toLowerCase().includes(mot)
            })
            if(Serche.length>0){
                console.log("trouve")
                  affichage(Serche)
               
            }
            else{
                let cart=document.getElementById("cards")
                cart.textContent=""
                let p=document.createElement("p")
                 p.className=" w-full flex justify-center font-bold text-[40px]  text-red-500 bg-sky-50 h-80 items-center "
                p.textContent+="pas trouve"
               
                cart.appendChild(p)
                
            }
          
         
        })
         let slectd=document.getElementById("Selection")
        slectd.addEventListener("change",()=>{
            let motSlectd=slectd.value.toLowerCase()
            let SilctdFiltrge=plants.filter(el=>{
                return el.category.toLowerCase()===motSlectd
            })
            
            affichage(SilctdFiltrge)
            
          
       
        })
      
        affichage(plants)
         console.log(plants)
         
         
    }
    catch(e){
        console.log("error:"+e)
    }
    
   
}

 function statique(){
   
    
        let prix=document.getElementById("prix")
     
   
        

        let prixTotal=plants.reduce((acc,ele)=>{
          return acc+ele.price*ele.quantity
        },0)
       
        console.log(prixTotal)
        prix.textContent=prixTotal +" DH"
        let nombreTotal=document.getElementById("nomberReference")
        let total=plants.length
        nombreTotal.textContent=total
        let category=document.getElementById("categories")
        let nombreCetgores=plants.reduce((acc,ele)=>{
            return acc+ele.quantity
        },0)
        category.textContent=nombreCetgores
        
        console.log(total)
        
    }

let modl = document.getElementById("modal");
function modal() {
    let ajouter = document.getElementById("Ajouter");
  
    let annuler=document.getElementById("closeModal")
   

    ajouter.addEventListener("click", () => {
        console.log("yes");
       
       
    
        modl.showModal(); 
        form1
         annuler.addEventListener("click",()=>{
        modl.close()
    })
    });
}
function ajouter(){
    let Ajouter=document.getElementById("BtnAjouter")
    Ajouter.addEventListener("click",()=>{
        let nv_plant={
            id:"plt-"+new Date(),
            name:document.getElementById("nom").value,
            scientificName:document.getElementById("scientificName").value,
            category:document.getElementById("category").value,
            exposition:document.getElementById("exposition").value,
            quantity:Number(document.getElementById("quantity").value),
            price:Number(document.getElementById("price").value)
        }
        console.log(nv_plant)
        plants.push(nv_plant)
        console.log(plants)
        affichage(plants)
    
        modl.close()
        Swal.fire({
            title: "Succès !",
            text: "operation est succès",
            icon: "success",
            confirmButtonText: "OK"
        })
    

    })
      
   
}


let idModif = null;

function modalMdificartion() {
    let cart = document.getElementById("cards");
    let annuler = document.getElementById("closeModal");
    let Ajouter = document.getElementById("BtnAjouter");

    
    cart.addEventListener("click", (e) => {

        if (e.target.classList.contains("modifer")) {

            idModif = e.target.dataset.id;

            let plante = plants.find(el => el.id === idModif);

            if (plante) {

                document.getElementById("nom").value = plante.name;
                document.getElementById("scientificName").value = plante.scientificName;
                document.getElementById("category").value = plante.category;
                document.getElementById("quantity").value = plante.quantity;
                document.getElementById("price").value = plante.price;

                Ajouter.textContent = "Modifier";
                Ajouter.id="modifer"

                modl.showModal();
            }
        }
    });

    Ajouter.addEventListener("click", (e) => {

      

            let plante = plants.find(el => el.id === idModif);

            if (plante) {

                plante.name = document.getElementById("nom").value;
                plante.scientificName = document.getElementById("scientificName").value;
                plante.quantity = Number(document.getElementById("quantity").value);
                plante.category = document.getElementById("category").value;
                plante.price = Number(document.getElementById("price").value);

                affichage(plants);

                modl.close();
                Swal.fire({
                    title: "Succès !",
                    text: " operation est succès",
                    icon: "success",
                    confirmButtonText: "OK"
                })
            

               
            }
        
    });

    annuler.addEventListener("click", () => {
        modl.close();
      
    });
}




function Supprimer(){
    let card=document.getElementById("cards")

        card.addEventListener("click",(e)=>{
         
           if(e.target.classList.contains("supprimer")){
            console.log("yes")
                let id=e.target.dataset.id
                console.log(id)
                let elementSuprimer=plants.findIndex(el=>el.id===id)
                console.log(elementSuprimer)
                Swal.fire({
                    title: 'Êtes-vous sûr ?',
                    text: "Cette action est irréversible !",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Oui, supprimer !',
                    cancelButtonText: 'Annuler'
                }).then(res=>{
                    if(res.isConfirmed){
                        console.log("yes est confirm")
                        if(elementSuprimer>-1){
                            console.log(elementSuprimer)
                               plants.splice(elementSuprimer,1)
                               affichage(plants)
                               Swal.fire({
                                title: "Succès !",
                                text: "La plante a été supprimer avec succès",
                                icon: "success",
                                confirmButtonText: "OK"
                            })
                        
                            console.log(plants.length)
                        }
                     
                    }
                })

                
      
        }})
}
modal();
modalMdificartion()
ajouter()
Supprimer()
getData()
