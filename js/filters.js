function searchPlants(plants,search){
    const word=search.trim().toLowerCase();

    return plants.filter(p=>{
        const name=p.name.toLowerCase();
        const scientific=(p.scientificName || "").toLowerCase();
        return name.includes(word) || scientific.includes(word);
    });

}
function filterByCategory(plants,category){
    if(category===""){
        return plants;
    }
    return plants.filter(p=>p.category===category);

}

function sortPlant(plants,value){
    if(value==="name-asc"){
        plants.sort((a,b)=>{
            const x=a.name.toLowerCase();
            const y=b.name.toLowerCase();
            if(x<y) return -1;
            if(x>y) return 1;
            return 0;
        });
    }else if(value==="name-desc"){
        plants.sort((a,b)=>{
            const x=a.name.toLowerCase();
            const y=b.name.toLowerCase();
            if(x<y) return 1;
            if(x>y) return -1;
            return 0;
        });
    }else if(value==="price-asc"){
        plants.sort((a,b)=>a.price-b.price);
    }else if(value==="price-desc"){
        plants.sort((a,b)=>b.price-a.price);
    }else if(value==="quantity-asc"){
        plants.sort((a,b)=>a.quantity-b.quantity);
    }else if(value==="quantity-desc"){
        plants.sort((a,b)=>b.quantity-a.quantity);
    }
    return plants;
}

export function applyFilters(plants,search,category,sort){
    let result=searchPlants(plants,search);
    result=filterByCategory(result,category);
    result=sortPlant(result,sort);
    return result;
}