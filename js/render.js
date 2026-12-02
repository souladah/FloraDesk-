export function renderKPIs(plants) {
  const refs = plants.length;
  const qte = plants.reduce((s, p) => s + Number(p.quantity), 0);
  const val = plants.reduce((s, p) => s + Number(p.quantity) * Number(p.price), 0);
  document.getElementById("kpi-reference").textContent = refs;
  document.getElementById("kpi-quantite").textContent = qte;
  document.getElementById("kpi-valeur").textContent = val.toFixed(2) + " DH";
}