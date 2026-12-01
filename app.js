
function affichage(resultat) {

    let card = document.getElementById("cards");
    card.replaceChildren()
   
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
    });
    // supprimer()
}
let plants=[]
async function getData(){
    try{
         let res=await  fetch("./plants.json")
         let data= await res.json()
         console.log(data)
         affichage(data.plants)
         let tri=document.getElementById("tri-option")
       
        tri.addEventListener("change", ()=>{
            let motTri=tri.value
            console.log(motTri)
            if(motTri==="Prix croissante"){
                console.log("yes")
                    
                     let triCroissante=data.plants.sort((a,b)=>{
                        return a.price-b.price})
                     console.log(triCroissante)
                        affichage(triCroissante)
                      }
            if(motTri==="Prix décroissant"){
                console.log("yes")
                let triDeCroissante=data.plants.sort((a,b)=>{
                    return b.price-a.price
                })
                affichage(triDeCroissante)
            }
            if(motTri==="Quantité croissante"){
                console.log("yes")
                let triQuntiteCroissante=data.plants.sort((a,b)=>{
                return a.quantity-b.quantity
            })
            affichage(triQuntiteCroissante)
            }
            if(motTri==="Quantité décroissante"){
                let triQuntiteDecroissante=data.plants.sort((a,b)=>{
                    return b.quantity-a.quantity
                })
                affichage(triQuntiteDecroissante)
            }
            if(motTri==="Nom A - Z"){
                console.log("yes")
                let TriNameCroissante=data.plants.sort((a, b) => {
                    return a.name.localeCompare(b.name)})
                console.log(TriNameCroissante)
                affichage(TriNameCroissante)

            }
            if(motTri==="Nom Z - A"){
                console.log("yes")
                let triNameDecroissante=data.plants.sort((a,b)=>{
                    return b.name.localeCompare(a.name)
                })
                affichage(triNameDecroissante)
            }
            else{
                affichage(data.plants)
            }

        })
        let recherch=document.getElementById("serch")
        recherch.addEventListener("input",()=>{
            let mot=recherch.value.toLowerCase()
            console.log(mot)
            let Serche=data.plants.filter(el=>{
                return el.name.toLowerCase().includes(mot) || el.scientificName.toLowerCase().includes(mot)
            })
            affichage(Serche)
        })
         let slectd=document.getElementById("Selection")
        slectd.addEventListener("change",()=>{
            let motSlectd=slectd.value.toLowerCase()
            let SilctdFiltrge=data.plants.filter(el=>{
                return el.category.toLowerCase()===motSlectd
            })
            affichage(SilctdFiltrge)
        })
        plants=data.plants
        console.log(plants)
    }
    catch(e){
        console.log("error:"+e)
    }
    
   
}

async function statique(){
    console.log(plants)
    try{
        let prix=document.getElementById("prix")
        let res=await fetch("./plants.json")
        let data=await res.json()
        let planet=data.plants
   
        
        console.log(planet)
        let prixTotal=planet.reduce((acc,ele)=>{
          return acc+ele.price*ele.quantity
        },0)
       
        console.log(prixTotal)
        prix.textContent=prixTotal +" DH"
        let nombreTotal=document.getElementById("nomberReference")
        let total=planet.length
        nombreTotal.textContent=total
        let category=document.getElementById("categories")
        let nombreCetgores=planet.reduce((acc,ele)=>{
            return acc+ele.quantity
        },0)
        category.textContent=nombreCetgores
        
        console.log(total)
        
    }
    catch(e){
        console.log("error"+e)
    }
  
    
   
}
let modl = document.getElementById("modal");
function modal() {
    let ajouter = document.getElementById("Ajouter");
  
    let annuler=document.getElementById("closeModal")
   

    ajouter.addEventListener("click", () => {
        console.log("yes");
        modl.showModal(); 
         annuler.addEventListener("click",()=>{
        modl.close()
    })
    });
  
}
function ajouter(){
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
}
function modalMdificartion(){
    let cart=document.getElementById("cards")
    let annuler=document.getElementById("closeModal")
    let Ajouter=document.getElementById("BtnAjouter")
    
    cart.addEventListener("click",(e)=>{
        if(e.target.classList.contains("modifer")){
            console.log("click modifer")
            Ajouter.textContent="Modifier"
            let id=e.target.dataset.id
            let plante=plants.find(el=>el.id===id)
            document.getElementById("nom").value=plante.name
            document.getElementById("scientificName").value=plante.scientificName
            document.getElementById("category").value=plante.category
            document.getElementById("quantity").value=plante.quantity
            document.getElementById("price").value=plante.price
            modl.showModal()
            Ajouter.addEventListener("click",()=>{
                let plante=plants.find(el=>el.id===id)
                if(plante){
                    plante.name=document.getElementById("nom").value
                    plante.scientificName= document.getElementById("scientificName").value
                    plante.category=document.getElementById("category").value
                    plante.quantity=  document.getElementById("quantity").value
                    plante.price=document.getElementById("price").value
                    affichage(plants)
                }
            })
        }
        annuler.addEventListener("click",()=>{
            modl.close()
        })    
    })
}
let Ajouter=document.getElementById("BtnAjouter")
Ajouter.addEventListener("click",ajouter)
function Supprimer(){
    let card=document.getElementById("cards")

        card.addEventListener("click",(e)=>{
            console.log("click")
           if(e.target.classList.contains("supprimer")){
                let id=e.target.dataset.id
                console.log(id)
                let elementSuprimer=plants.find(el=>el.id===id)
                console.log(elementSuprimer)
                if(confirm("est que vous confirme suprrimer cet planet")){
                    plants.splice(elementSuprimer,1)
                    affichage(plants)
                }
           }
        })
}


Supprimer()

modal();
modalMdificartion()
ajouter()


getData()
statique()



