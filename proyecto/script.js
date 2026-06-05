const elements = [
  {num:1, sym:"H", name:"Hidrógeno", mass:1.008, category:"nonmetal"},
  {num:2, sym:"He", name:"Helio", mass:4.003, category:"noble-gas"},
  {num:3, sym:"Li", name:"Litio", mass:6.941, category:"alkali"},
  {num:4, sym:"Be", name:"Berilio", mass:9.012, category:"alkaline"},
  {num:5, sym:"B", name:"Boro", mass:10.81, category:"metalloid"},
  {num:6, sym:"C", name:"Carbono", mass:12.011, category:"nonmetal"},
  {num:7, sym:"N", name:"Nitrógeno", mass:14.007, category:"nonmetal"},
  {num:8, sym:"O", name:"Oxígeno", mass:15.999, category:"nonmetal"},
  {num:9, sym:"F", name:"Flúor", mass:18.998, category:"halogen"},
  {num:10, sym:"Ne", name:"Neón", mass:20.180, category:"noble-gas"},
  {num:11, sym:"Na", name:"Sodio", mass:22.99, category:"alkali"},
  {num:12, sym:"Mg", name:"Magnesio", mass:24.305, category:"alkaline"},
  {num:13, sym:"Al", name:"Aluminio", mass:26.982, category:"post-transition"},
  {num:14, sym:"Si", name:"Silicio", mass:28.085, category:"metalloid"},
  {num:15, sym:"P", name:"Fósforo", mass:30.974, category:"nonmetal"},
  {num:16, sym:"S", name:"Azufre", mass:32.06, category:"nonmetal"},
  {num:17, sym:"Cl", name:"Cloro", mass:35.45, category:"halogen"},
  {num:18, sym:"Ar", name:"Argón", mass:39.948, category:"noble-gas"},
  {num:19, sym:"K", name:"Potasio", mass:39.098, category:"alkali"},
  {num:20, sym:"Ca", name:"Calcio", mass:40.078, category:"alkaline"},
  {num:21, sym:"Sc", name:"Escandio", mass:44.956, category:"transition"},
  {num:22, sym:"Ti", name:"Titanio", mass:47.867, category:"transition"},
  {num:23, sym:"V", name:"Vanadio", mass:50.942, category:"transition"},
  {num:24, sym:"Cr", name:"Cromo", mass:51.996, category:"transition"},
  {num:25, sym:"Mn", name:"Manganeso", mass:54.938, category:"transition"},
  {num:26, sym:"Fe", name:"Hierro", mass:55.845, category:"transition"},
  {num:27, sym:"Co", name:"Cobalto", mass:58.933, category:"transition"},
  {num:28, sym:"Ni", name:"Níquel", mass:58.693, category:"transition"},
  {num:29, sym:"Cu", name:"Cobre", mass:63.546, category:"transition"},
  {num:30, sym:"Zn", name:"Zinc", mass:65.38, category:"transition"},
  {num:31, sym:"Ga", name:"Galio", mass:69.723, category:"post-transition"},
  {num:32, sym:"Ge", name:"Germanio", mass:72.63, category:"metalloid"},
  {num:33, sym:"As", name:"Arsénico", mass:74.922, category:"metalloid"},
  {num:34, sym:"Se", name:"Selenio", mass:78.971, category:"nonmetal"},
  {num:35, sym:"Br", name:"Bromo", mass:79.904, category:"halogen"},
  {num:36, sym:"Kr", name:"Kriptón", mass:83.798, category:"noble-gas"},
  {num:37, sym:"Rb", name:"Rubidio", mass:85.468, category:"alkali"},
  {num:38, sym:"Sr", name:"Estroncio", mass:87.62, category:"alkaline"},
  {num:39, sym:"Y", name:"Itrio", mass:88.906, category:"transition"},
  {num:40, sym:"Zr", name:"Zirconio", mass:91.224, category:"transition"},
  {num:41, sym:"Nb", name:"Niobio", mass:92.906, category:"transition"},
  {num:42, sym:"Mo", name:"Molibdeno", mass:95.95, category:"transition"},
  {num:43, sym:"Tc", name:"Tecnecio", mass:98, category:"transition"},
  {num:44, sym:"Ru", name:"Rutenio", mass:101.07, category:"transition"},
  {num:45, sym:"Rh", name:"Rodio", mass:102.91, category:"transition"},
  {num:46, sym:"Pd", name:"Paladio", mass:106.42, category:"transition"},
  {num:47, sym:"Ag", name:"Plata", mass:107.87, category:"transition"},
  {num:48, sym:"Cd", name:"Cadmio", mass:112.41, category:"transition"},
  {num:49, sym:"In", name:"Indio", mass:114.82, category:"post-transition"},
  {num:50, sym:"Sn", name:"Estaño", mass:118.71, category:"post-transition"},
  {num:51, sym:"Sb", name:"Antimonio", mass:121.76, category:"metalloid"},
  {num:52, sym:"Te", name:"Telurio", mass:127.6, category:"metalloid"},
  {num:53, sym:"I", name:"Yodo", mass:126.9, category:"halogen"},
  {num:54, sym:"Xe", name:"Xenón", mass:131.29, category:"noble-gas"},
  {num:55, sym:"Cs", name:"Cesio", mass:132.91, category:"alkali"},
  {num:56, sym:"Ba", name:"Bario", mass:137.33, category:"alkaline"},
  {num:57, sym:"La", name:"Lantano", mass:138.91, category:"lanthanide"},
  {num:58, sym:"Ce", name:"Cerio", mass:140.12, category:"lanthanide"},
  {num:59, sym:"Pr", name:"Praseodimio", mass:140.91, category:"lanthanide"},
  {num:60, sym:"Nd", name:"Neodimio", mass:144.24, category:"lanthanide"},
  {num:61, sym:"Pm", name:"Prometio", mass:145, category:"lanthanide"},
  {num:62, sym:"Sm", name:"Samario", mass:150.36, category:"lanthanide"},
  {num:63, sym:"Eu", name:"Europio", mass:151.96, category:"lanthanide"},
  {num:64, sym:"Gd", name:"Gadolinio", mass:157.25, category:"lanthanide"},
  {num:65, sym:"Tb", name:"Terbio", mass:158.93, category:"lanthanide"},
  {num:66, sym:"Dy", name:"Disprosio", mass:162.5, category:"lanthanide"},
  {num:67, sym:"Ho", name:"Holmio", mass:164.93, category:"lanthanide"},
  {num:68, sym:"Er", name:"Erbio", mass:167.26, category:"lanthanide"},
  {num:69, sym:"Tm", name:"Tulio", mass:168.93, category:"lanthanide"},
  {num:70, sym:"Yb", name:"Iterbio", mass:173.05, category:"lanthanide"},
  {num:71, sym:"Lu", name:"Lutecio", mass:174.97, category:"lanthanide"},
  {num:72, sym:"Hf", name:"Hafnio", mass:178.49, category:"transition"},
  {num:73, sym:"Ta", name:"Tantalio", mass:180.95, category:"transition"},
  {num:74, sym:"W", name:"Wolframio", mass:183.84, category:"transition"},
  {num:75, sym:"Re", name:"Renio", mass:186.21, category:"transition"},
  {num:76, sym:"Os", name:"Osmio", mass:190.23, category:"transition"},
  {num:77, sym:"Ir", name:"Iridio", mass:192.22, category:"transition"},
  {num:78, sym:"Pt", name:"Platino", mass:195.08, category:"transition"},
  {num:79, sym:"Au", name:"Oro", mass:196.97, category:"transition"},
  {num:80, sym:"Hg", name:"Mercurio", mass:200.59, category:"transition"},
  {num:81, sym:"Tl", name:"Talio", mass:204.38, category:"post-transition"},
  {num:82, sym:"Pb", name:"Plomo", mass:207.2, category:"post-transition"},
  {num:83, sym:"Bi", name:"Bismuto", mass:208.98, category:"post-transition"},
  {num:84, sym:"Po", name:"Polonio", mass:209, category:"metalloid"},
  {num:85, sym:"At", name:"Astato", mass:210, category:"halogen"},
  {num:86, sym:"Rn", name:"Radón", mass:222, category:"noble-gas"},
  {num:87, sym:"Fr", name:"Francio", mass:223, category:"alkali"},
  {num:88, sym:"Ra", name:"Radio", mass:226, category:"alkaline"},
  {num:89, sym:"Ac", name:"Actinio", mass:227, category:"actinide"},
  {num:90, sym:"Th", name:"Torio", mass:232.04, category:"actinide"},
  {num:91, sym:"Pa", name:"Protactinio", mass:231.04, category:"actinide"},
  {num:92, sym:"U", name:"Uranio", mass:238.03, category:"actinide"},
  {num:93, sym:"Np", name:"Neptunio", mass:237, category:"actinide"},
  {num:94, sym:"Pu", name:"Plutonio", mass:244, category:"actinide"},
  {num:95, sym:"Am", name:"Americio", mass:243, category:"actinide"},
  {num:96, sym:"Cm", name:"Curio", mass:247, category:"actinide"},
  {num:97, sym:"Bk", name:"Berkelio", mass:247, category:"actinide"},
  {num:98, sym:"Cf", name:"Californio", mass:251, category:"actinide"},
  {num:99, sym:"Es", name:"Einstenio", mass:252, category:"actinide"},
  {num:100, sym:"Fm", name:"Fermio", mass:257, category:"actinide"},
  {num:101, sym:"Md", name:"Mendelevio", mass:258, category:"actinide"},
  {num:102, sym:"No", name:"Nobelio", mass:259, category:"actinide"},
  {num:103, sym:"Lr", name:"Lawrencio", mass:266, category:"actinide"},
  {num:104, sym:"Rf", name:"Rutherfordio", mass:267, category:"transition"},
  {num:105, sym:"Db", name:"Dubnio", mass:268, category:"transition"},
  {num:106, sym:"Sg", name:"Seaborgio", mass:269, category:"transition"},
  {num:107, sym:"Bh", name:"Bohrio", mass:270, category:"transition"},
  {num:108, sym:"Hs", name:"Hassio", mass:270, category:"transition"},
  {num:109, sym:"Mt", name:"Meitnerio", mass:278, category:"transition"},
  {num:110, sym:"Ds", name:"Darmstadtio", mass:281, category:"transition"},
  {num:111, sym:"Rg", name:"Roentgenio", mass:282, category:"transition"},
  {num:112, sym:"Cn", name:"Copernicio", mass:285, category:"transition"},
  {num:113, sym:"Nh", name:"Nihonio", mass:286, category:"post-transition"},
  {num:114, sym:"Fl", name:"Flerovio", mass:289, category:"post-transition"},
  {num:115, sym:"Mc", name:"Moscovio", mass:290, category:"post-transition"},
  {num:116, sym:"Lv", name:"Livermorio", mass:293, category:"post-transition"},
  {num:117, sym:"Ts", name:"Tenesino", mass:294, category:"halogen"},
  {num:118, sym:"Og", name:"Oganesón", mass:294, category:"noble-gas"}
];

const table = document.getElementById('table');
const searchInput = document.getElementById('search');
let currentFilter = 'all';

function renderTable(data) {
  table.innerHTML = '';
  data.forEach(el => {
    const div = document.createElement('div');
    div.className = `element ${el.category}`;
    div.innerHTML = `
      <div class="atomic-number">${el.num}</div>
      <div class="symbol">${el.sym}</div>
      <div class="name">${el.name}</div>
    `;
    div.addEventListener('click', () => showModal(el));
    table.appendChild(div);
  });
}

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.category;
    filterAndSearch();
  });
});

function filterAndSearch() {
  const term = searchInput.value.toLowerCase().trim();
  let filtered = elements;

  if (currentFilter !== 'all') {
    filtered = filtered.filter(el => el.category === currentFilter);
  }

  if (term !== '') {
    filtered = filtered.filter(el => {
      const numStr = el.num.toString();
      if (numStr === term) return true;
      const nameLower = el.name.toLowerCase();
      return nameLower === term || 
             nameLower.startsWith(term) ||
             nameLower.split(' ').some(word => word === term);
    });
  }

  renderTable(filtered);
}

searchInput.addEventListener('input', filterAndSearch);

// Inicial
renderTable(elements);

function showModal(el) {
  document.getElementById('modal-symbol').textContent = el.sym;
  document.getElementById('modal-name').textContent = el.name;
  document.getElementById('modal-number').textContent = `Número atómico: ${el.num}`;
  document.getElementById('modal-mass').textContent = `Masa atómica: ${el.mass}`;
  document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});