const $=id=>document.getElementById(id);
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
function calc(){const s=+$('spend').value,c=+$('coverage').value/100,d=+$('discount').value/100;const saved=s*c*d;$('result').textContent='Monthly savings: '+usd(saved)+' | Annualized: '+usd(saved*12)+' | Estimated monthly cost: '+usd(s-saved)}
$('f').onsubmit=e=>{e.preventDefault();calc()};calc();
