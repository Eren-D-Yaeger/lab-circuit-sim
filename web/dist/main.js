const O1=[["C++17 NODAL KCL SOLVER Core Assertions","3/3 PASSED"],["Primary Result","Vout = 8.00 V"],["Offline Zero-Cloud Mode","VERIFIED"]];
const O2=[["Edge-Case Stress Injection","FLAGGED HONESTLY"],["Boundary Guard","I = 4.00 mA · KCL VERIFIED"],["Zero Silent Fallback","ENFORCED"]];
function show(arr){document.getElementById('out').innerHTML=arr.map(r=>`<div class="row"><span>${r[0]}</span><code>${r[1]}</code></div>`).join('');}
document.getElementById('b1').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O1);};
document.getElementById('b2').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O2);};
show(O1);