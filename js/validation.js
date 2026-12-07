const rules = [
    {
        field: "name",
        regex: /^[a-zA-ZÀ-ÿ' -]{2,60}$/,
        message: "Nom invalide."
    },
    {
        field: "scientificName",
        regex: /^$|^[a-zA-ZÀ-ÿ' -]{3,60}$/,
        message: "Nom scientifique invalide."
    },
    {
        field: "category",
        regex: /^(Plante d'intérieur|Aromatique|Arbre fruitier|Succulente|Plante ornementale)$/,
        message: "Catégorie invalide."
    },
    {
        field: "exposition",
        regex: /^(Plein soleil|Mi-ombre|Ombre|Lumière indirecte)$/,
        message: "Exposition invalide."
    },
    {
        field: "quantity",
        regex: /^[0-9]+$/,
        message: "Quantité invalide."
    },
    {
        field: "price",
        regex: /^[0-9]+(\.[0-9]{1,2})?$/,
        message: "Prix invalide."
    },
    {
        field: "image",
        regex: /^$|^https?:\/\/.+$/,
        message: "URL image invalide."
    }
];

export function validatePlant(data) {
    const errors = {};

    for (const rule of rules) {
        if (!rule.regex.test(data[rule.field] || "")) {
            errors[rule.field]= rule.message;
        }
    }

    return errors;
}