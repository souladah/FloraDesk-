function searchPlants(plants,search){
    return plants.filter((p)=>{
               return p.name.toLowerCase().trim().includes(search.toLowerCase().trim()) || (p.scientificName||"").toLowerCase().trim().includes(search.toLowerCase().trim())
    }
    )
}

function filterByCategory(plants,category){
    if(category===""){
        return plants;
    }
    return plants.filter(p=>p.category===category);

}

function sortPlant(plants, value) {
    switch (value) {
        case "name-asc":
            plants.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case "name-desc":
            plants.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case "price-asc":
            plants.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            plants.sort((a, b) => b.price - a.price);
            break;
        case "quantity-asc":
            plants.sort((a, b) => a.quantity - b.quantity);
            break;
        case "quantity-desc":
            plants.sort((a, b) => b.quantity - a.quantity);
            break;
    }
    return plants;
}

export function applyFilters(plants,search,category,sort){
    let result=searchPlants(plants,search);
    result=filterByCategory(result,category);
    result=sortPlant(result,sort);
    return result;
}