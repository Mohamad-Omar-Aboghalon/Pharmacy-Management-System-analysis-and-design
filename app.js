// Demo data and shared page configuration.
const TODAY = '2025-04-27';
// reference "system date" used for expiry checks (matches the documentation screens)
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const app = $('#app');
const I = (n, c = '') => `<span class="material-symbols-outlined ${c}">${n}</span>`;
const CATS = [
  'Antibiotics',
  'Pain Relievers',
  'Gastrointestinal',
  'Antihistamines',
  'Diabetes',
  'Cough & Cold',
  'Vitamins',
  'Cardiovascular',
  'Respiratory'
];
let M = [
  ['Paracetamol 500mg', '1234567890', 25, 100, 10, '2027-12-31', 'Pain Relievers', 'Pharma Co.'],
  ['Amoxicillin 500mg', '1112223334', 45, 5, 10, '2026-11-10', 'Antibiotics', 'Medico Supplies'],
  ['Ibuprofen 400mg', '9876543210', 30, 50, 10, '2027-05-25', 'Pain Relievers', 'Global Pharma'],
  ['Omeprazole 20mg', '4567891230', 40, 20, 15, '2026-10-28', 'Gastrointestinal', 'Health & Care'],
  ['Cetirizine 10mg', '3216549870', 15, 6, 15, '2026-10-15', 'Antihistamines', 'Life Medical'],
  ['Azithromycin 500mg', '7891234560', 55, 12, 10, '2026-11-10', 'Antibiotics', 'United Drugs'],
  ['Metformin 500mg', '6543217890', 20, 0, 10, '2026-09-30', 'Diabetes', 'Care Plus'],
  ['Cough Syrup', '9638527410', 35, 25, 10, '2026-12-05', 'Cough & Cold', 'Delta Pharma']
];
let S = [
  ['Pharma Co.', '01012345678', 'Cairo, Egypt', 1],
  ['Medico Supplies', '01098765432', 'Giza, Egypt', 1],
  ['Health & Care', '01234567890', 'Alexandria, Egypt', 1],
  ['Global Pharma', '01111222333', 'Cairo, Egypt', 1],
  ['Life Medical', '01055667788', 'Mansoura, Egypt', 0],
  ['United Drugs', '01299887766', 'Tanta, Egypt', 1],
  ['Care Plus', '01044556677', 'Cairo, Egypt', 1],
  ['Delta Pharma', '01066778899', 'Zagazig, Egypt', 1]
];
let P = [
  ['PUR-2025-001', '2025-01-10', 'Pharma Co.', 5, 1250, 'Completed'],
  ['PUR-2025-002', '2025-01-18', 'Medico Supplies', 3, 780, 'Completed'],
  ['PUR-2025-003', '2025-02-05', 'Global Pharma', 8, 2450, 'Completed'],
  ['PUR-2025-004', '2025-02-20', 'Life Medical', 4, 1100, 'Pending'],
  ['PUR-2025-005', '2025-03-10', 'United Drugs', 6, 1980, 'Completed'],
  ['PUR-2025-006', '2025-03-22', 'Care Plus', 2, 560, 'Cancelled'],
  ['PUR-2025-007', '2025-04-05', 'Delta Pharma', 7, 2300, 'Completed'],
  ['PUR-2025-008', '2025-04-18', 'Pharma Co.', 4, 1100, 'Completed']
];
let L = [
  ['SAL-2025-001', '2025-01-12', 'Walk-in Customer', 3, 350, 'Cash', 'Completed'],
  ['SAL-2025-002', '2025-01-20', 'Mohamed Hassan', 2, 125, 'Cash', 'Completed'],
  ['SAL-2025-003', '2025-02-05', 'Sara Ali', 5, 480, 'Card', 'Completed'],
  ['SAL-2025-004', '2025-02-18', 'Walk-in Customer', 1, 75, 'Cash', 'Completed'],
  ['SAL-2025-005', '2025-03-01', 'Omar Khaled', 4, 620, 'Card', 'Completed'],
  ['SAL-2025-006', '2025-03-15', 'Walk-in Customer', 2, 210, 'Cash', 'Pending'],
  ['SAL-2025-007', '2025-04-03', 'Nour Ahmed', 3, 390, 'Card', 'Completed'],
  ['SAL-2025-008', '2025-04-19', 'Walk-in Customer', 1, 60, 'Cash', 'Cancelled']
];
let LS = [
  ['Amoxicillin 500mg', 'Antibiotics', 5, 20, 'Critical'],
  ['Paracetamol 500mg', 'Pain Relief', 8, 30, 'Low'],
  ['Ibuprofen 400mg', 'Pain Relief', 4, 20, 'Critical'],
  ['Omeprazole 20mg', 'Gastrointestinal', 6, 15, 'Low'],
  ['Amlodipine 5mg', 'Cardiovascular', 3, 10, 'Critical'],
  ['Metformin 500mg', 'Diabetes', 7, 25, 'Low'],
  ['Vitamin D3 1000IU', 'Vitamins', 9, 30, 'Low'],
  ['Salbutamol Inhaler', 'Respiratory', 2, 10, 'Critical'],
  ['Cetirizine 10mg', 'Antihistamines', 8, 20, 'Low'],
  ['Losartan 50mg', 'Cardiovascular', 5, 15, 'Critical']
];
let EX = [
  ['Amoxicillin 500mg', 'AMX001', '2025-05-15', 100],
  ['Paracetamol 500mg', 'PAR2024', '2025-06-10', 250],
  ['Omeprazole 20mg', 'OMP018', '2025-07-01', 80],
  ['Ibuprofen 400mg', 'IBU772', '2025-08-20', 150],
  ['Amlodipine 5mg', 'AML2025', '2025-09-05', 60],
  ['Metformin 500mg', 'MET332', '2025-10-12', 120],
  ['Cetirizine 10mg', 'CET909', '2025-11-01', 90],
  ['Vitamin D3 1000IU', 'VIT444', '2025-12-05', 70],
  ['Salbutamol Inhaler', 'SAL122', '2026-01-10', 40],
  ['Losartan 50mg', 'LOS678', '2026-02-14', 200]
];
let pn = 9;
let sn = 9;
let last = {};
let IT = [];
const NAV = [
  ['dashboard', 'home', 'Dashboard'],
  ['medicines', 'pill', 'Medicines'],
  ['suppliers', 'group', 'Suppliers'],
  ['purchases', 'inventory_2', 'Purchases'],
  ['sales', 'shopping_cart', 'Sales'],
  ['low-stock', 'warning', 'Low Stock'],
  ['expiry', 'calendar_month', 'Expiry Tracking'],
  ['reports', 'bar_chart', 'Reports']
];
const PC = {
  'In Stock': 'g',
  Completed: 'g',
  Active: 'g',
  Valid: 'g',
  'Low Stock': 'y',
  Pending: 'y',
  Low: 'y',
  Inactive: 'y',
  'Expiring Soon': 'y',
  'Near Expiry': 'y',
  'Out of Stock': 'r',
  Critical: 'r',
  Cancelled: 'r',
  Expired: 'r'
};
// Small helpers for common labels, messages, and page elements.
const pill = t => `<span class="pill ${PC[t]||'g'}">${t}</span>`;
const st = m =>
  m[3] == 0 ? 'Out of Stock' : m[3] <= m[4] ? 'Low Stock' : 'In Stock';
const money = n => (+n).toLocaleString('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const toast = m => {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600)
};
const bn = (m, s = '') => {
  $('#bn').innerHTML = `<div class="err">${I('priority_high','ex')}<div>${s?`<b>${m}</b><span class="t">${s}</span>`:`<span class="t">${m}</span>`}</div><button onclick="this.parentNode.remove()">${I('close')}</button></div>`
};
function shell(key, title, body){
  app.innerHTML = `<div class="shell"><aside class="side"><div class="brand"><img src="logo-sidebar.png" alt="Pharmacy Management System"></div><nav>${NAV.map(n=>`<a href="#${n[0]}" class="${n[0]===key?'on':''}">${I(n[1])}${n[2]}</a>`).join('')}</nav><hr><a href="#login">${I('logout')}Logout</a></aside><main><header class="top"><button class="hb" onclick="document.body.classList.toggle('mini')">${I('menu')}</button><h1>${title}</h1><div class="pf"><span class="av">${I('person')}</span>Ahmed Ali${I('keyboard_arrow_down')}</div></header><div class="ct">${body}</div></main></div>`
}
const head = (ic, t, sub, btn, tn = '') => `<div class="ch"><span class="ib ${tn}">${I(ic)}</span><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${btn||''}</div>`;
const fhead = (back, h, ic, t, sub) => `<div class="ch f"><a class="btn g sm" href="#${h}">${I('arrow_back')}${back}</a><span class="ib">${I(ic)}</span><div><h2>${t}</h2><p>${sub}</p></div></div>`;
const add = (l, h) => `<a class="btn p" href="#${h}">${I('add')}${l}</a>`;
const pg = n => `<div class="pager"><button>${I('arrow_back')}</button>${Array.from({length:n},(_,i)=>`<button class="${i?'':'on'}">${i+1}</button>`).join('')}<button>${I('arrow_forward')}</button></div>`;
const foot = (n, t, u, p) => `<div class="foot"><span id="shown" data-t="${t}" data-u="${u}">Showing 1 to ${n} of ${t} ${u}</span>${p?pg(p):''}</div>`;
const T = (h, rows, x = []) => `<div class="tw"><table class="tbl"><thead><tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr data-x="${x[i]||''}">${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sr = (ph, c = '*') => `<div class="iw sr grow">${I('search')}<input class="in flt" data-c="${c}" placeholder="${ph}"></div>`;
const sl = (l, c, o) => `<div class="fd">${l?`<label>${l}</label>`:''}<select class="in flt" data-c="${c}">${o.map((x,i)=>`<option value="${i?x:''}">${x}</option>`).join('')}</select></div>`;
const dtf = (l, v, c, k) => `<div class="fd"><label>${l}</label><div class="iw">${I('calendar_month')}<input type="date" class="in flt" data-c="${c}" data-k="${k}" value="${v}" style="min-width:190px"></div></div>`;
// Search, filtering, and form helpers.
const clr = () => {
  $$('.flt').forEach(c => {
    c.value = c.type === 'date'
      ? (c.dataset.k === 'from' ? '2025-01-01' : '2025-12-31')
      : '';
    delete c.dataset.t;
  });
  flt();
};
function flt(){
  const cs = $$('.flt'), rows = $$('.tbl tbody tr');
  let n = 0;

  rows.forEach(tr => {
    const ok = cs.every(c => {
      const v = c.value.trim().toLowerCase();
      if (!v || (c.type === 'date' && !c.dataset.t)) return true;

      const t = c.dataset.c === '*'
        ? tr.textContent.toLowerCase()
        : c.dataset.c === 'x'
          ? (tr.dataset.x || '').toLowerCase()
          : (tr.children[+c.dataset.c]?.textContent || '').toLowerCase();

      return c.dataset.k === 'from'
        ? t >= v
        : c.dataset.k === 'to'
          ? t <= v
          : t.includes(v);
    });

    tr.hidden = !ok;
    if (ok) n++;
  });

  const s = $('#shown');
  if (s) {
    s.textContent = `Showing ${n ? 1 : 0} to ${n} of ${n === rows.length ? s.dataset.t : n} ${s.dataset.u}`;
  }
}
document.addEventListener('input', e => {
  if (e.target.classList?.contains('flt')) {
    if (e.target.type === 'date') e.target.dataset.t = 1;
    flt();
  }
});
const act = (e, d, eye) => `<div class="ac">${eye?`<button class="ab" onclick="toast('Details view is not available in this demo')">${I('visibility')}</button>`:`<a class="ab" href="${e}">${I('edit_square')}</a>`}<button class="ab r" onclick="${d}">${I('delete')}</button></div>`;
const F = (id, l, ic, ph, o = {}) => {
  const r = o.r !== 0, c = o.o ? `<select id="${id}" class="in">${o.nb?'':`<option value="">${ph}</option>`}${o.o.map(x=>`<option ${x===o.v?'selected':''}>${x}</option>`).join('')}</select>` : o.a ? `<textarea id="${id}" class="in" placeholder="${ph}" rows="4">${o.v||''}</textarea>` : `<input id="${id}" class="in" type="${o.t||'text'}" ${o.t==='number'?'min="0" step="any"':''} placeholder="${ph}" value="${o.v??''}">`;
  return `<div class="fd ${o.w?'w':''}"><label>${l}${r?' <i>*</i>':''}</label><div class="iw${o.a?' ta':''}">${I(ic)}${c}</div><small></small></div>`;
};
function V(rules){
  let ok = 1;

  $$('.fd').forEach(d => {
    d.classList.remove('bad');
    const s = d.querySelector('small');
    if (s) s.textContent = '';
  });

  for (const[id, msg, fn]of rules){
    const el = $('#' + id), d = el.closest('.fd');
    if (d.classList.contains('bad')) continue;

    if (!(fn ? fn(el.value) : el.value.trim() !== '')){
      d.classList.add('bad');
      d.querySelector('small').textContent = msg;
      ok = 0
    }
  }
  return ok
}
// Shared confirmation page and individual page renderers.
const done = (k, title, ttl, sub, h, ic, rows, extra, back, bh, more, mh, one) => shell(k, title, `<section class="card succ ${one?'one':''}"><div class="ok">${I('check')}</div><h2>${ttl}</h2><p>${sub}</p><div class="det"><h3>${h}</h3><div class="dr"><span class="ib big">${I(ic)}</span><dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl></div></div>${extra}<div class="bt"><a class="btn g" href="#${bh}">${I('list')}${back}</a><a class="btn p" href="#${mh}">${I('add')}${more}</a></div></section>`);
// Login and dashboard pages.
function pLogin(){
  app.innerHTML = `<main class="lg"><section class="lv" style="background-image:url(login-panel.png)"></section><section class="lw"><form class="lc" id="lf" novalidate><img src="logo-login.png" alt=""><h2>Pharmacy Management System</h2><p class="sub">Please login to continue</p><div id="bn"></div><div class="fd"><label>Username</label><div class="iw">${I('person')}<input id="u" class="in" placeholder="Enter your username"></div></div><div class="fd"><label>Password</label><div class="iw">${I('lock')}<input id="pw" class="in" type="password" placeholder="Enter your password"><button type="button" class="eye" onclick="const p=$('#pw');p.type=p.type==='password'?'text':'password';this.innerHTML=I(p.type==='password'?'visibility_off':'visibility')">${I('visibility_off')}</button></div></div><button class="lb">Login</button></form></section></main>`;
  $('#lf').onsubmit = e => {
    e.preventDefault();
    const u = $('#u').value.trim(), p = $('#pw').value;
    if (!u || !p)return bn('Please fill in all required fields.');
    if (u === 'admin' && p === 'admin123')location.hash = 'dashboard';
    else bn('Incorrect email or password.<br>Please try again.')
  }
}
function pDash(){
  const lw = [
    ['Amoxicillin 500mg', 5, 10],
    ['Paracetamol 500mg', 8, 20],
    ['Ibuprofen 400mg', 3, 10],
    ['Cetirizine 10mg', 6, 15]
  ], ex = [
    ['Azithromycin 500mg', '2026-11-10', 'Near Expiry'],
    ['Omeprazole 20mg', '2026-10-28', 'Near Expiry'],
    ['Cough Syrup', '2026-10-15', 'Near Expiry'],
    ['Metformin 500mg', '2026-09-30', 'Expired']
  ], ra = [
    ['2026-10-17 14:30', 'Sale', 'Paracetamol 500mg (2 pcs)'],
    ['2026-10-17 12:10', 'Purchase', 'Amoxicillin 500mg (50 pcs)'],
    ['2026-10-17 10:05', 'Add Medicine', 'Cetirizine 10mg'],
    ['2026-10-16 16:20', 'Update Medicine', 'Ibuprofen 400mg']
  ];
  const sc = (c, ic, l, v, s) => `<div class="stat ${c}"><span class="ib">${I(ic)}</span><div><span class="l">${l}</span><b>${v}</b><small>${s}</small></div></div>`;
  shell('dashboard', 'Dashboard', `<div class="stats">${sc('b','pill','Total Medicines',120,'Active medicines')}${sc('g','deployed_code','Total Suppliers',8,'Registered suppliers')}${sc('y','shopping_cart','Total Purchases',25,'This month')}${sc('r','shopping_cart','Total Sales',42,'This month')}</div>

<div class="pg"><section class="pn rd"><div class="ph">${I('warning')}<h3>Low Stock Alerts</h3><a class="btn" href="#low-stock">View All</a></div>${T(['Medicine Name','Current Qty','Min. Level'],lw.map(r=>[r[0],`<span class="rn">${r[1]}</span>`,`<span class="rn">${r[2]}</span>`]))}</section>

<section class="pn yl"><div class="ph">${I('calendar_month')}<h3>Expiry Alerts</h3><a class="btn" href="#expiry">View All</a></div>${T(['Medicine Name','Expiry Date','Status'],ex.map(r=>[r[0],r[1],pill(r[2])]))}</section></div>

<div class="pg"><section class="pn"><div class="ph">${I('bar_chart')}<h3>Stock Status</h3></div><div class="dw"><div class="dn" style="background:conic-gradient(#3fb383 0 75%,#ffd36b 75% 91.67%,#f25b5b 91.67% 100%)"><div><span><b>120</b>Medicines</span></div></div><div class="lgd"><span><label><i class="dt" style="background:#3fb383"></i>In Stock</label><b>90</b></span><span><label><i class="dt" style="background:#ffd36b"></i>Low Stock</label><b>20</b></span><span><label><i class="dt" style="background:#f25b5b"></i>Out of Stock</label><b>10</b></span></div></div></section>

<section class="pn"><div class="ph">${I('schedule')}<h3>Recent Activities</h3><button class="btn bl" onclick="toast('No more activities')">View All</button></div>${T(['Date & Time','Action','Details'],ra)}</section></div>`)
}
// Medicine pages.
function pMed(){
  shell('medicines', 'Medicines', `<section class="card">${head('medication','Medicines List','',add('Add Medicine','medicine-form/new'),'n')}<div class="bd"><div class="tool">${sr('Search by name or barcode...')}${sl('','x',['Category',...CATS])}${sl('',7,['Status','In Stock','Low Stock','Out of Stock'])}<button class="btn g" onclick="clr()">Clear</button></div>${T(['#','Medicine Name','Barcode','Price (EGP)','Quantity','Min. Stock','Expiry Date','Status','Actions'],M.map((m,i)=>[i+1,m[0],m[1],money(m[2]),m[3],m[4],m[5],pill(st(m)),act('#medicine-form/'+i,`delMed(${i})`)]),M.map(m=>m[6]))}${foot(M.length,M.length,'medicines',1)}</div></section>`)
}
function delMed(i){
  M.splice(i, 1);
  pMed();
  toast('Medicine deleted successfully')
}
function pMedForm(a){
  const e = a !== 'new', m = e ? M[ +a] : [];
  shell('medicines', e ? 'Edit Medicine' : 'Add Medicine', `<section class="card">${fhead('Back to Medicines','medicines','pill',e?'Edit Medicine':'Add New Medicine',e?'Update the medicine details below and click Save.':'Enter the medicine details below and click Save.')}<div class="bd"><div id="bn"></div><div class="fg">${F('name','Medicine Name','person','Enter medicine name',{v:m[0]})}${F('cat','Category','grid_view','Select category',{o:CATS,v:m[6]})}${F('bar','Barcode','barcode','Enter barcode',{v:m[1]})}${F('sup','Supplier','apartment','Select supplier',{o:S.map(s=>s[0]),v:m[7],r:0})}${F('price','Price (EGP)','paid','Enter price',{t:'number',v:m[2]!=null?money(m[2]).replace(',',''):''})}${F('qty','Quantity','deployed_code','Enter quantity',{t:'number',v:m[3]})}${F('min','Minimum Stock','package_2','Enter minimum stock',{t:'number',v:m[4]})}${F('exp','Expiry Date','calendar_month','dd/mm/yyyy',{t:'date',v:m[5]})}</div></div><div class="ft">${e?`<button class="btn ro" onclick="delMed(${a});location.hash='medicines'">${I('delete')}Delete Medicine</button>`:'<span></span>'}<div><a class="btn g" href="#medicines">Cancel</a><button class="btn p" onclick="saveMed('${a}')">${I('save')}${e?'Save Changes':'Save'}</button></div></div></section>`)
}
function saveMed(a){
  const g = i => $('#' + i).value.trim(), e = a !== 'new';
  if (!V([['name', 'Medicine name is required.'], ['cat', 'Category is required.'], ['bar', 'Barcode is required.'], ['price', 'Price is required.', v => v !== '' && + v > 0], ['qty', 'Quantity is required.', v => v !== '' && + v >= 0], ['min', 'Minimum stock is required.', v => v !== '' && + v >= 0], ['exp', 'Expiry date is required.']]))return bn('Please fill in all required fields.');
  if (g('exp') < TODAY){
    V([['exp', 'Expiry date cannot be in the past.', () => 0]]);
    return bn('Expiry date cannot be in the past.')
  }
  if (M.some((m, i) => m[1] === g('bar') && !(e && i == +a))){
    V([['bar', 'Barcode already exists.', () => 0]]);
    return bn('Barcode already exists.')
  }
  const r = [
    g('name'),
    g('bar'),
    +g('price'),
    +g('qty'),
    +g('min'),
    g('exp'),
    g('cat'),
    g('sup') || '-'
  ];
  last = r;
  if (e){
    M[ +a] = r;
    toast('Medicine updated successfully');
    location.hash = 'medicines'
  }
  else{
    M.push(r);
    location.hash = 'medicine-done'
  }
}
function dMed(){
  const m = last.length ? last : M[M.length - 1];
  done('medicines', 'Add Medicine', 'Medicine Added Successfully!', 'The new medicine has been added to the inventory.', 'Medicine Details', 'pill', [['Name:', m[0]], ['Barcode:', m[1]], ['Category:', m[6]], ['', ''], ['Supplier:', m[7]], ['', ''], ['Price (EGP):', money(m[2])], ['Quantity:', m[3]], ['Minimum Stock:', m[4]], ['Expiry Date:', m[5]]], '', 'Back to Medicines', 'medicines', 'Add Another Medicine', 'medicine-form/new')
}
// Supplier pages.
function pSup(){
  shell('suppliers', 'Suppliers', `<section class="card">${head('group','Suppliers List','Manage pharmaceutical suppliers.',add('Add Supplier','supplier-form/new'))}<div class="bd"><div class="tool">${sr('Search by name, phone or address...')}<button class="btn g" onclick="clr()">Clear</button></div>${T(['#','Supplier Name','Phone Number','Address','Status','Actions'],S.map((s,i)=>[i+1,s[0],s[1],s[2],pill(s[3]?'Active':'Inactive'),act('#supplier-form/'+i,`delSup(${i})`)]))}${foot(S.length,S.length,'suppliers',1)}</div></section>`)
}
function delSup(i){
  if (P.some(p => p[2] === S[i][0])){
    const d = document.createElement('div');
    d.className = 'mo';
    d.innerHTML = `<div class="md"><button class="x" onclick="this.closest('.mo').remove()">${I('close')}</button><span class="ex">${I('priority_high')}</span><h3>Cannot Delete Supplier</h3><p>This supplier cannot be deleted because it is used in existing purchases.</p><button class="btn r2" onclick="this.closest('.mo').remove()">OK</button></div>`;
    document.body.appendChild(d);
    return
  }
  S.splice(i, 1);
  pSup();
  toast('Supplier deleted successfully')
}
function pSupForm(a){
  const e = a !== 'new', s = e ? S[ +a] : [
    ,
    ,
    ,
    1
  ];
  shell('suppliers', e ? 'Edit Supplier' : 'Add Supplier', `<section class="card">${fhead('Back to Suppliers','suppliers','group',e?'Edit Supplier':'Add New Supplier','Enter the supplier details below and click Save.')}<div class="bd"><div id="bn"></div><div class="fg">${F('sn','Supplier Name','person','Enter supplier name',{v:s[0],w:1})}${F('ph','Phone Number','call','Enter phone number (e.g. 01012345678)',{v:s[1],w:1})}${F('ad','Address','location_on','Enter supplier address',{a:1,v:s[2],w:1})}<div class="fd w"><div class="stt"><label>Status <i>*</i></label><label class="tg"><input type="checkbox" id="act" ${s[3]?'checked':''} onchange="$('#al').textContent=this.checked?'Active':'Inactive'"><u></u></label><span id="al">${s[3]?'Active':'Inactive'}</span></div></div></div></div><div class="ft"><span></span><div><a class="btn g" href="#suppliers">Cancel</a><button class="btn p" onclick="saveSup('${a}')">${I('save')}Save Supplier</button></div></div></section>`)
}
function saveSup(a){
  const g = i => $('#' + i).value.trim(), e = a !== 'new';
  if (!V([['sn', 'Supplier name is required.'], ['ph', 'Phone number is required.'], ['ad', 'Address is required.']]))return bn('Please fill in all required fields.');
  if (!/^\d{11}$/.test(g('ph'))){
    V([['ph', 'Enter a valid 11-digit phone number.', () => 0]]);
    return bn('Please enter a valid phone number.')
  }
  if (S.some((s, i) => s[1] === g('ph') && !(e && i == +a))){
    V([['ph', 'Phone number already exists.', () => 0]]);
    return bn('Phone number already exists.')
  }
  const r = [
    g('sn'),
    g('ph'),
    g('ad'),
    $('#act').checked ? 1 : 0
  ];
  last = r;
  if (e){
    S[ +a] = r;
    toast('Supplier updated successfully');
    location.hash = 'suppliers'
  }
  else{
    S.push(r);
    location.hash = 'supplier-done'
  }
}
function dSup(){
  const s = last.length ? last : S[S.length - 1];
  done('suppliers', 'Add Supplier', 'Supplier Added Successfully!', 'The new supplier has been added to the system.', 'Supplier Details', 'group', [['Supplier Name:', s[0]], ['Phone Number:', s[1]], ['Address:', s[2]], ['Status:', pill(s[3] ? 'Active' : 'Inactive')]], '', 'Back to Suppliers', 'suppliers', 'Add Another Supplier', 'supplier-form/new', 1)
}
// Purchases and sales pages.
function pList(k){
  const s = k === 'sale', A = s ? L : P;
  shell(s ? 'sales' : 'purchases', s ? 'Sales' : 'Purchases', `<section class="card">${head(s?'shopping_cart':'deployed_code',s?'Sales':'Purchases',s?'Record and manage medicine sales to customers.':'Record and manage medicine purchases from suppliers.',add(s?'New Sale':'New Purchase',(s?'sale':'purchase')+'-form'))}<div class="bd"><div class="tool">${dtf('From Date','2025-01-01',2,'from')}${dtf('To Date','2025-12-31',2,'to')}${s?sl('Payment Method',6,['All Methods','Cash','Card']):sl('Supplier',3,['All Suppliers',...S.map(x=>x[0])])}${sr(s?'Search by invoice number or customer...':'Search by invoice number...',s?'*':1)}<button class="btn g" onclick="clr()">Clear</button></div>${T(s?['#','Invoice No.','Date','Customer','Items','Total Amount (EGP)','Payment Method','Status','Actions']:['#','Invoice No.','Date','Supplier','Items','Total Amount (EGP)','Status','Actions'],A.map((r,i)=>[i+1,r[0],r[1],r[2],r[3]+(r[3]==1?' item':' items'),money(r[4]),...(s?[r[5],pill(r[6])]:[pill(r[5])]),act('',`delTx('${k}',${i})`,1)]))}${foot(A.length,A.length+(s?20:16),s?'sales':'purchases',s?4:3)}</div></section>`)
}
function delTx(k, i){
  (k === 'sale' ? L : P).splice(i, 1);
  pList(k);
  toast('Record deleted successfully')
}
function pTx(k){
  const s = k === 'sale', n = s ? sn : pn, Z = s ? 'Sale' : 'Purchase', pl = s ? 'sales' : 'purchases', inv = `${s?'SAL':'PUR'}-2025-${String(n).padStart(3,'0')}`;
  IT = s ? [
    ['Paracetamol 500mg', 2, 25],
    ['Vitamin C 1000mg', 1, 40],
    ['Ibuprofen 400mg', 3, 30],
    ['Amoxicillin 500mg', 1, 45]
  ] : [
    ['Paracetamol 500mg', 100, 20],
    ['Amoxicillin 500mg', 50, 45],
    ['Vitamin C 1000mg', 80, 30],
    ['Ibuprofen 400mg', 60, 25]
  ];
  shell(pl, 'Add ' + Z, `<section class="card">${fhead('Back to '+(s?'Sales':'Purchases'),pl,s?'shopping_cart':'deployed_code','Add New '+Z,s?'Record a new medicine sale to a customer.':'Record a new purchase of medicines from a supplier.')}<div class="bd"><div id="bn"></div><div class="fx ${s?'c4':''}">${F('inv','Invoice Number','description','',{v:inv})}${F('dt',Z+' Date','calendar_month','',{t:'date',v:'2025-04-25'})}${s?F('cu','Customer','person','',{o:['Walk-in Customer','Mohamed Hassan','Sara Ali','Omar Khaled','Nour Ahmed'],nb:1,r:0,v:'Walk-in Customer'})+F('pm','Payment Method','credit_card','',{o:['Cash','Card'],nb:1,v:'Cash'}):F('su','Supplier','apartment','',{o:S.map(x=>x[0]),nb:1,v:'Pharma Co.'})}</div>

<div class="addbox"><h3>${s?'Add Medicines to Sale':'Add Medicines'}</h3><div class="fx ab4">${F('mi','Medicine','pill','',{o:M.map(m=>m[0]),nb:1,v:'Paracetamol 500mg'})}${F('q','Quantity','deployed_code','',{t:'number',v:s?2:100})}${F('up','Unit Price (EGP)','paid','',{t:'number',v:s?'25.00':'20.00'})}<button class="btn p" onclick="addIt('${k}')">${I('add')}${s?'Add to Sale':'Add to List'}</button></div></div><div id="items"></div>

<div class="bot"><div class="fd"><label>Notes (Optional)</label><div class="iw ta">${I('description')}<textarea class="in" placeholder="Enter any additional notes..." rows="4"></textarea></div></div><div class="tot"><div><span>Subtotal (EGP)</span><span id="sb"></span></div><div><span>Discount (EGP)</span><input id="ds" class="in" type="number" min="0" placeholder="0.00" oninput="tot()"></div><div class="tt"><span>Total Amount (EGP)</span><b id="ta"></b></div></div></div></div><div class="ft"><span></span><div><a class="btn g" href="#${pl}">Cancel</a><button class="btn p" onclick="saveTx('${k}')">${I('save')}Save ${Z}</button></div></div></section>`);
  $('#mi').onchange = () => {
    const m = M.find(x => x[0] === $('#mi').value);
    if (s && m)$('#up').value = money(m[2])
  };
  rIt()
}
const sub = () => IT.reduce((a, x) => a + x[1] * x[2], 0);
function rIt(){
  $('#items').innerHTML = T(['#', 'Medicine Name', 'Quantity', 'Unit Price (EGP)', 'Total (EGP)', 'Actions'], IT.map((x, i) => [i + 1, x[0], x[1], money(x[2]), money(x[1] * x[2]), `<button class="ab r" onclick="IT.splice(${i},1);rIt()">${I('delete')}</button>`]));
  tot()
}
function tot(){
  const d = +$('#ds').value || 0;
  $('#sb').textContent = money(sub());
  $('#ta').textContent = money(Math.max(sub() - d, 0))
}
function addIt(k){
  const s = k === 'sale', n = $('#mi').value, q = +$('#q').value, p = +$('#up').value;
  if (!V([['q', 'Quantity must be greater than 0.', () => q > 0], ['up', 'Price is required.', () => p > 0]]))return;
  if (s){
    const m = M.find(x => x[0] === n);
    if (m){
      const have = m[3] - IT.filter(x => x[0] === n).reduce((a, x) => a + x[1], 0);
      if (q > have){
        V([['q', 'Requested quantity exceeds available stock.', () => 0]]);
        return bn('Insufficient stock!', `Only ${Math.max(have,0)} units available for this medicine.`)
      }
      if (m[5] < TODAY)return bn('Expired medicine!', 'This medicine has expired and cannot be sold.')
    }
  }
  IT.push([n, q, p]);
  $('#bn').innerHTML = '';
  rIt()
}
function saveTx(k){
  const s = k === 'sale', g = i => $('#' + i).value.trim();
  if (!V([['inv', 'Invoice number is required.'], ['dt', (s ? 'Sale' : 'Purchase') + ' date is required.']]))return bn('Please fill in all required fields.');
  if (!IT.length)return bn('Please fill in all required fields.', 'Add at least one medicine to the list.');
  if (s)for (const x of IT){
    const m = M.find(y => y[0] === x[0]);
    if (!m)continue;
    if (x[1] > m[3])return bn('Insufficient stock!', `Only ${m[3]} units available for ${m[0]}.`);
    if (m[5] < TODAY)return bn('Expired medicine!', `${m[0]} has expired and cannot be sold.`)
  }
  IT.forEach(x => {
    const m = M.find(y => y[0] === x[0]);if (m)m[3] += s ? -x[1] : x[1]
  });
  const total = Math.max(sub() - ( +$('#ds').value || 0), 0), items = IT.map(x => x.slice());
  last = {
    inv : g('inv'), dt : g('dt'), who : s ? g('cu') : g('su'), pm : s ? g('pm') : '', total, items
  };
  (s ? L : P).unshift(s ? [last.inv, last.dt, last.who, items.length, total, last.pm, 'Completed'] : [last.inv, last.dt, last.who, items.length, total, 'Completed']);
  s ? sn++ : pn++;
  location.hash = k + '-done'
}
function dTx(k){
  const s = k === 'sale', l = last.items ? last : {
    inv : '', dt : '', who : '', pm : '', total : 0, items : []
  }, Z = s ? 'Sale' : 'Purchase';
  done(s ? 'sales' : 'purchases', 'Add ' + Z, s ? 'Sale Recorded Successfully!' : 'Purchase Added Successfully!', `The ${s?'sale':'purchase'} has been recorded and the inventory has been updated.`, Z + ' Details', s ? 'shopping_cart' : 'deployed_code', [['Invoice Number:', l.inv], [Z + ' Date:', l.dt], [s ? 'Customer:' : 'Supplier:', l.who], ...(s ? [['Payment Method:', l.pm]] : []), ['Total Amount (EGP):', money(l.total)], ['Status:', pill('Completed')]], `<div class="det"><h3>${s?'Items Sold':'Items Purchased'}</h3>${T(['#','Medicine Name','Quantity','Unit Price (EGP)','Total (EGP)'],l.items.map((x,i)=>[i+1,x[0],x[1],money(x[2]),money(x[1]*x[2])]))}</div>`, 'Back to ' + (s ? 'Sales' : 'Purchases'), s ? 'sales' : 'purchases', 'Add Another ' + Z, k + '-form', 1)
}
// Stock alerts, expiry tracking, and reports.
function pLow(){
  const cats = [
    ...new Set(LS.map(x => x[1]))
  ];
  shell('low-stock', 'Low Stock', `<section class="card">${head('warning','Low Stock Medicines','Medicines with quantity at or below the minimum stock level.','','rd')}<div class="bd"><div class="tool">${sr('Search by medicine name...',1)}${sl('Category',2,['All Categories',...cats])}${sl('Status',5,['Low Stock','Critical','Low'])}<button class="btn g" onclick="clr()">Clear</button></div>${T(['#','Medicine Name','Category','Current Stock','Minimum Stock','Status','Actions'],LS.map((r,i)=>[i+1,r[0],r[1],`<b class="rn">${r[2]}</b>`,r[3],pill(r[4]),`<div class="ac"><button class="ab" onclick="toast('Details view is not available in this demo')">${I('visibility')}</button><a class="ab" href="#purchase-form">${I('shopping_cart')}</a></div>`]))}${foot(LS.length,LS.length,'low stock items',0)}</div></section>`)
}
function pExp(){
  const dd = x => Math.round((new Date(x) - new Date(TODAY)) / 864e5), sx = d => d < 0 ? 'Expired' : d <= 90 ? 'Expiring Soon' : 'Valid';
  shell('expiry', 'Expiry Tracking', `<section class="card">${head('calendar_month','Expiring Medicines','Track medicines that are nearing or past their expiry date.','','rd')}<div class="bd"><div class="tool">${dtf('From Date','2025-01-01',3,'from')}${dtf('To Date','2025-12-31',3,'to')}${sl('Status',6,['All','Expiring Soon','Valid','Expired'])}${sr('Search by medicine name or batch number...')}<button class="btn g" onclick="clr()">Clear</button></div>${T(['#','Medicine Name','Batch Number','Expiry Date','Days Left','Current Stock','Status','Actions'],EX.map((r,i)=>{const d=dd(r[2]),s=sx(d),h=s!=='Valid';return[i+1,r[0],r[1],h?`<span class="rr">${r[2]}</span>`:r[2],h?`<span class="rr">${d}</span>`:d,r[3],pill(s),act('',`EX.splice(${i},1);pExp();toast('Record deleted successfully')`,1)]}))}${foot(EX.length,EX.length,'items',1)}</div></section>`)
}
function pRep(){
  const mo = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
  ], sa = [
    3200,
    3850,
    4120,
    3900,
    5600,
    6200,
    4700,
    4000,
    4800,
    5100,
    5800,
    4500
  ], pu = [
    2100,
    2600,
    2800,
    2700,
    3800,
    4100,
    3000,
    2500,
    3200,
    3100,
    3800,
    3200
  ];
  let sv = `<svg class="bar" viewBox="0 0 560 230">`;
  [
    0,
    2000,
    4000,
    6000,
    8000,
    10000
  ].forEach(v => {
    const y = 190 - v / 10000 * 170;sv += `<line x1="52" x2="552" y1="${y}" y2="${y}" stroke="#e5ebf3"/><text x="44" y="${y+4}" text-anchor="end">${v.toLocaleString('en-US')}</text>`
  });
  sa.forEach((v, i) => {
    const x = 62 + i * 41.3, h = v / 10000 * 170, h2 = pu[i] / 10000 * 170;sv += `<rect x="${x}" y="${190-h}" width="14" height="${h}" rx="2" fill="#1a63d6"/><rect x="${x+15}" y="${190-h2}" width="14" height="${h2}" rx="2" fill="#7fb4f8"/><text x="${x+14}" y="210" text-anchor="middle">${mo[i]}</text>`
  });
  sv += '</svg>';
  const cat = [
    ['Pain Relief', 35, '#3b82f6'],
    ['Antibiotics', 25, '#22a06b'],
    ['Vitamins', 15, '#fbc531'],
    ['Cardiovascular', 10, '#fb923c'],
    ['Gastrointestinal', 8, '#ef5b5b'],
    ['Respiratory', 5, '#8b5cf6'],
    ['Others', 2, '#b8bfca']
  ];
  let c = 0;
  const cg = cat.map(x => {
    const a = c;c += x[1];return`${x[2]} ${a}% ${c}%`
  }).join(',');
  const tp = [
    ['Paracetamol 500mg', 320],
    ['Amoxicillin 500mg', 280],
    ['Ibuprofen 400mg', 240],
    ['Vitamin C 1000mg', 180],
    ['Omeprazole 20mg', 150]
  ], sm = [
    ['January', 3200, 2100, 1100, 18],
    ['February', 3850, 2600, 1250, 22],
    ['March', 4120, 2800, 1320, 25],
    ['April', 3900, 2700, 1200, 20],
    ['May', 5600, 3800, 1800, 32],
    ['June', 6200, 4100, 2100, 35]
  ];
  const kp = (c, ic, l, v, t) => `<div class="stat ${c}"><span class="ib">${I(ic)}</span><div><span class="l" style="font-size:16px">${l}</span><b style="font-size:30px">${v}</b><small class="up">${I('trending_up')} ${t}% <i>vs previous period</i></small></div></div>`;
  shell('reports', 'Reports', `<section class="card">${head('bar_chart','Reports','View and analyze your pharmacy data.',`<div class="dr2">${I('calendar_month')}<input type="date" id="rf" value="2025-01-01">${I('arrow_forward')}<input type="date" id="rt" value="2025-12-31"></div><button class="btn p" onclick="genRep()">Generate</button>`)}<div class="bd"><div id="bn"></div><div class="stats">${kp('g','shopping_cart','Total Sales','EGP 48,560',12)}${kp('b','deployed_code','Total Purchases','EGP 32,400',8)}${kp('y','toll','Profit','EGP 16,160',18)}${kp('r','description','Total Transactions',245,10)}</div>

<div class="rg"><section class="pn"><div class="ph"><h3 style="font-size:20px">Monthly Sales vs Purchases</h3><span style="margin-left:auto;font-size:15px"><i class="dt" style="background:#1a63d6"></i>Sales (EGP) &nbsp; <i class="dt" style="background:#7fb4f8"></i>Purchases (EGP)</span></div>${sv}</section><section class="pn"><h3 class="t">Top Selling Medicines</h3><div class="tp" style="color:#4c5c74;margin:0"><span>Medicine Name</span><span></span><span>Quantity Sold</span></div>${tp.map(x=>`<div class="tp"><span>${x[0]}</span><div class="tr"><i style="width:${x[1]/400*100}%"></i></div><b style="font-weight:500">${x[1]}</b></div>`).join('')}</section></div>

<div class="rg b2"><section class="pn"><h3 class="t">Sales by Category</h3><div class="dw"><div class="dn" style="background:conic-gradient(${cg})"><div><span>Total Sales<b style="font-size:20px">EGP 48,560</b></span></div></div><div class="lgd">${cat.map(x=>`<span><label><i class="dt" style="background:${x[2]}"></i>${x[0]}</label><span>${x[1]}%</span></span>`).join('')}</div></div></section><section class="pn"><h3 class="t">Sales Summary</h3>${T(['Period','Sales (EGP)','Purchases (EGP)','Profit (EGP)','Transactions'],sm.map(r=>[r[0],r[1].toLocaleString('en-US'),r[2].toLocaleString('en-US'),r[3].toLocaleString('en-US'),r[4]]))}</section></div></div></section>`)
}
function genRep(){
  if ($('#rf').value > $('#rt').value)return bn('Start date cannot be after end date.');
  $('#bn').innerHTML = '';
  toast('Report generated successfully')
}
// Select the page associated with the current URL hash.
function render(){
  const[p, a] = (location.hash.slice(1) || 'login').split('/');
  window.scrollTo(0, 0);
  document.body.classList.remove('mini');
  ({
    login : pLogin, dashboard : pDash, medicines : pMed, 'medicine-form' : () => pMedForm(a), 'medicine-done' : dMed, suppliers : pSup, 'supplier-form' : () => pSupForm(a), 'supplier-done' : dSup, purchases : () => pList('purchase'), 'purchase-form' : () => pTx('purchase'), 'purchase-done' : () => dTx('purchase'), sales : () => pList('sale'), 'sale-form' : () => pTx('sale'), 'sale-done' : () => dTx('sale'), 'low-stock' : pLow, expiry : pExp, reports : pRep
  }
  [p] || pDash)()
}
addEventListener('hashchange', render);
render();
