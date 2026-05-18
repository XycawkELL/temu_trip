const destinations = [
  { id:1,  name:'Pulau Bali',    loc:'Bali',              mood:'healing',   rating:4.9, img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',  desc:'Pulau Dewata yang terkenal dengan sawah terasering, pura kuno, pantai memukau, dan budaya Hindu yang kaya. Salah satu destinasi favorit wisatawan dunia.', time:'Apr–Oct', price:'Gratis – Rp50rb', dur:'3–7 hari', popular:98 },
  { id:2,  name:'Raja Ampat',    loc:'Papua Barat',       mood:'adventure', rating:4.9, img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',  desc:'Surga bawah laut dengan keanekaragaman hayati tertinggi di dunia. Kepulauan ini menawarkan snorkeling, diving, dan pemandangan alam yang luar biasa.', time:'Oct–Apr', price:'Rp1.000rb+', dur:'5–10 hari', popular:95 },
  { id:3,  name:'Labuan Bajo',   loc:'NTT',               mood:'adventure', rating:4.8, img:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=600&q=80',  desc:'Pintu masuk ke Taman Nasional Komodo. Nikmati perjalanan laut, bertemu komodo di habitat aslinya, dan snorkeling di perairan jernih.', time:'Apr–Nov', price:'Rp150rb', dur:'3–5 hari', popular:92 },
  { id:4,  name:'Danau Toba',    loc:'Sumatera Utara',    mood:'healing',   rating:4.7, img:'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600&q=80',  desc:'Danau vulkanik terbesar di dunia dengan Pulau Samosir di tengahnya. Budaya Batak yang kental dan panorama alam memukau jadi daya tarik utama.', time:'Sepanjang tahun', price:'Rp15rb', dur:'2–4 hari', popular:88 },
  { id:5,  name:'Yogyakarta',    loc:'DIY',               mood:'culture',   rating:4.9, img:'https://images.unsplash.com/photo-1571406252241-db0280bd36cd?w=600&q=80',  desc:'Kota budaya Jawa dengan Keraton, Candi Borobudur dan Prambanan, kuliner legendaris, serta kehidupan seni yang hidup. Kota yang wajib dikunjungi.', time:'Mei–Sep', price:'Rp25rb – Rp50rb', dur:'3–5 hari', popular:97 },
  { id:6,  name:'Gunung Bromo',  loc:'Jawa Timur',        mood:'adventure', rating:4.7, img:'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600&q=80',  desc:'Lautan pasir seluas 5.000 hektare dengan kawah aktif yang menakjubkan. Matahari terbit dari Puncak B29 adalah pengalaman yang tak terlupakan.', time:'Apr–Nov', price:'Rp29rb', dur:'2–3 hari', popular:91 },
  { id:7,  name:'Wakatobi',      loc:'Sulawesi Tenggara', mood:'healing',   rating:4.8, img:'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80',  desc:'Taman Nasional laut dengan terumbu karang yang masih sangat terjaga. Wakatobi menjadi tujuan diving kelas dunia dengan visibilitas hingga 50 meter.', time:'Mar–Nov', price:'Rp200rb+', dur:'4–7 hari', popular:82 },
  { id:8,  name:'Pulau Lombok',  loc:'NTB',               mood:'romantic',  rating:4.8, img:'https://images.unsplash.com/photo-1573790387438-4da905039392?w=600&q=80',  desc:'Keindahan alam yang lebih tenang dari Bali dengan pantai putih bersih, Gunung Rinjani yang megah, dan keramahan warga Sasak yang tulus.', time:'Mei–Sep', price:'Gratis – Rp30rb', dur:'3–6 hari', popular:89 },
  { id:9,  name:'Belitung',      loc:'Bangka Belitung',   mood:'aesthetic', rating:4.7, img:'https://images.unsplash.com/photo-1559628233-100c798642e2?w=600&q=80',  desc:'Pantai dengan batu granit raksasa yang ikonik dan air sebening kristal. Surga fotografer dengan lanskap yang benar-benar unik di Indonesia.', time:'Mei–Sep', price:'Rp20rb', dur:'2–4 hari', popular:85 },
  { id:10, name:'Flores',        loc:'NTT',               mood:'adventure', rating:4.8, img:'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80',  desc:'Pulau dengan keindahan beragam mulai dari Danau Kelimutu yang berwarna tiga, desa adat, hingga pantai-pantai yang belum terjamah.', time:'Apr–Nov', price:'Rp25rb', dur:'4–7 hari', popular:83 },
  { id:11, name:'Derawan',       loc:'Kalimantan Timur',  mood:'healing',   rating:4.6, img:'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=600&q=80',  desc:'Kepulauan tersembunyi dengan kolam ubur-ubur tak menyengat, penyu hijau, dan terumbu karang indah yang masih alami.', time:'Mar–Nov', price:'Rp50rb+', dur:'3–5 hari', popular:78 },
  { id:12, name:'Bukittinggi',   loc:'Sumatera Barat',    mood:'culture',   rating:4.6, img:'https://images.unsplash.com/photo-1604665515238-18d3af65a8a2?w=600&q=80',  desc:'Kota di pegunungan Minangkabau dengan Ngarai Sianok yang dramatis, Jam Gadang yang ikonik, kuliner Padang terbaik, dan budaya Minang yang kaya.', time:'Sepanjang tahun', price:'Gratis – Rp20rb', dur:'2–3 hari', popular:76 },
  { id:13, name:'Kawah Ijen',    loc:'Banyuwangi',        mood:'adventure', rating:4.8, img:'https://images.unsplash.com/photo-1570364951474-984e4f71a742?w=600&q=80',  desc:'Terkenal dengan fenomena "Blue Fire" langka di dunia dan danau kawah asam berwarna toska yang memukau.', time:'Mei–Sep', price:'Rp100rb', dur:'2–3 hari', popular:90 },
  { id:14, name:'Nusa Penida',   loc:'Bali',              mood:'aesthetic', rating:4.7, img:'https://images.unsplash.com/photo-1558000143-a62174301540?w=600&q=80',  desc:'Pulau eksotis dengan tebing ikonik berbentuk T-Rex di Kelingking Beach dan spot snorkeling Manta Ray.', time:'Apr–Okt', price:'Rp25rb', dur:'1–3 hari', popular:94 },
  { id:15, name:'Tana Toraja',   loc:'Sulawesi Selatan',  mood:'culture',   rating:4.8, img:'https://images.unsplash.com/photo-1596700812984-7a315f629c41?w=600&q=80',  desc:'Tradisi budaya unik, makam pahat di tebing batu, dan rumah adat Tongkonan di pegunungan sejuk.', time:'Jun–Ags', price:'Rp50rb', dur:'3–5 hari', popular:86 },
  { id:16, name:'Sumba',         loc:'NTT',               mood:'aesthetic', rating:4.9, img:'https://images.unsplash.com/photo-1610488661603-5d55263a233b?w=600&q=80',  desc:'Bukit sabana keemasan yang membentang luas, desa adat megalitik, dan pantai murni yang sangat eksotis.', time:'Mei–Okt', price:'Rp50rb', dur:'4–6 hari', popular:93 },
  { id:17, name:'Pulau Weh',     loc:'Aceh',              mood:'healing',   rating:4.7, img:'https://images.unsplash.com/photo-1582299863774-32596ab6ebbc?w=600&q=80',  desc:'Titik paling barat Indonesia dengan panorama bawah laut spektakuler dan suasana yang menenangkan.', time:'Apr–Nov', price:'Rp20rb', dur:'3–4 hari', popular:81 },
  { id:18, name:'Tanjung Puting',loc:'Kalimantan Tengah', mood:'adventure', rating:4.8, img:'https://images.unsplash.com/photo-1563297138-0852e64628e9?w=600&q=80',  desc:'Menyusuri sungai dengan kapal Klotok dan bertemu langsung dengan Orang Utan di habitat aslinya.', time:'Jun–Sep', price:'Rp250rb', dur:'3–4 hari', popular:84 },
  { id:19, name:'Kep. Seribu',   loc:'Jakarta',           mood:'fun',       rating:4.5, img:'https://images.unsplash.com/photo-1601614055743-415fa316d203?w=600&q=80',  desc:'Pelarian terdekat dari Jakarta dengan deretan resort cantik dan aktivitas watersport yang seru.', time:'Mar–Okt', price:'Rp25rb+', dur:'1–2 hari', popular:87 },
  { id:20, name:'Likupang',      loc:'Sulawesi Utara',    mood:'healing',   rating:4.6, img:'https://images.unsplash.com/photo-1502484666504-20b57e7a81ce?w=600&q=80',  desc:'Destinasi super prioritas dengan pantai pasir putih membentang dan air laut yang sangat jernih.', time:'Apr–Nov', price:'Rp20rb', dur:'2–4 hari', popular:80 },
  { id:21, name:'Banda Neira',   loc:'Maluku',            mood:'culture',   rating:4.9, img:'https://images.unsplash.com/photo-1554460300-85942da6507c?w=600&q=80',  desc:'Jejak sejarah rempah dunia, benteng kuno, dan pemandangan Gunung Api Banda yang berdiri megah di laut biru.', time:'Okt–Des', price:'Rp20rb', dur:'5–7 hari', popular:79 },
  { id:22, name:'Dieng Plateau', loc:'Jawa Tengah',       mood:'aesthetic', rating:4.7, img:'https://images.unsplash.com/photo-1590425712749-09f61b0a8275?w=600&q=80',  desc:'Negeri di atas awan dengan kawah aktif, telaga warna-warni, dan kompleks candi Hindu tertua di Jawa.', time:'Mei–Ags', price:'Rp30rb', dur:'2–3 hari', popular:88 },
  { id:23, name:'Bunaken',       loc:'Sulawesi Utara',    mood:'healing',   rating:4.8, img:'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',  desc:'Taman nasional laut legendaris dengan dinding karang vertikal yang menakjubkan dan ribuan spesies ikan.', time:'Mei–Okt', price:'Rp50rb', dur:'3–5 hari', popular:85 },
  { id:24, name:'Ora Beach',     loc:'Maluku Tengah',     mood:'romantic',  rating:4.9, img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',  desc:'Maladewa-nya Indonesia. Penginapan di atas air dengan latar tebing karst dan air laut bening kristal.', time:'Mar–Mei', price:'Gratis', dur:'3–5 hari', popular:82 },
  { id:25, name:'Gili Trawangan',loc:'Lombok',            mood:'fun',       rating:4.7, img:'https://images.unsplash.com/photo-1534008843787-086f5569818f?w=600&q=80',  desc:'Pulau tanpa kendaraan bermotor, pesta pantai, sunset memukau, dan spot diving kura-kura yang populer.', time:'Mei–Sep', price:'Gratis', dur:'2–4 hari', popular:96 },
  { id:26, name:'Rammang-Rammang',loc:'Sulawesi Selatan', mood:'aesthetic', rating:4.6, img:'https://images.unsplash.com/photo-1589136142558-946f1210ec0b?w=600&q=80',  desc:'Hutan batu karst terbesar kedua di dunia dengan sungai yang tenang membelah pegunungan kapur hijau.', time:'Apr–Okt', price:'Rp10rb', dur:'1–2 hari', popular:75 },
  { id:27, name:'Pantai Sawarna',loc:'Banten',            mood:'adventure', rating:4.5, img:'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&q=80',  desc:'Ombak besar untuk berselancar, gua karang tersembunyi, dan pemandangan laut selatan yang sangat dramatis.', time:'Mar–Nov', price:'Rp10rb', dur:'2–3 hari', popular:77 },
  { id:28, name:'Pulo Cinta',    loc:'Gorontalo',         mood:'romantic',  rating:4.8, img:'https://images.unsplash.com/photo-1506929199175-01041951730d?w=600&q=80',  desc:'Resort berbentuk hati di tengah laut jernih. Tempat paling sempurna untuk honeymoon dan relaksasi total.', time:'Sepanjang tahun', price:'Gratis', dur:'2–3 hari', popular:83 },
  { id:29, name:'Wayag',         loc:'Raja Ampat',        mood:'adventure', rating:4.9, img:'https://images.unsplash.com/photo-1589308454676-35079a40536c?w=600&q=80',  desc:'Ikon Raja Ampat. Mendaki bukit terjal untuk melihat gugusan pulau karst di tengah laut toska yang luar biasa.', time:'Okt–Apr', price:'Rp500rb+', dur:'1 hari', popular:91 },
  { id:30, name:'Candi Borobudur',loc:'Jawa Tengah',      mood:'culture',   rating:4.9, img:'https://images.unsplash.com/photo-1588582771144-8395f191b29a?w=600&q=80',  desc:'Candi Buddha terbesar di dunia. Keajaiban arsitektur kuno dengan ribuan relief yang menceritakan filosofi kehidupan.', time:'Mei–Sep', price:'Rp50rb – Rp450rb', dur:'1 hari', popular:99 }
];


let favorites = {};
let currentMood = 'all';
let searchQuery = '';
let currentModalId = null;
let sortMode = 'default';
let ratingFilter = 'all';

window.addEventListener('DOMContentLoaded', () => {
  renderGrid('featuredGrid', destinations.slice(0, 6));
  renderTrending();
  renderGrid('allGrid', destinations);
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
});

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById('page-' + id).classList.remove('hidden');
  const map = { home:0, destinations:1, favorites:2, about:3 };
  document.querySelectorAll('.nav-link').forEach((l,i) => l.classList.toggle('active', i === map[id]));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'favorites') renderFavorites();
  if (id === 'profile') document.getElementById('pstat-saved').textContent = Object.keys(favorites).length;
}

function renderGrid(containerId, data) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const nr = document.getElementById('noResult');
  if (data.length === 0) { el.innerHTML = ''; if (nr) nr.classList.remove('hidden'); return; }
  if (nr) nr.classList.add('hidden');
  el.innerHTML = data.map((d, i) => destCardHTML(d, i)).join('');
}

function destCardHTML(d, i) {
  const saved = favorites[d.id] ? '💛' : '🔖';
  const savedClass = favorites[d.id] ? 'saved' : '';
  return `
    <div class="dest-card" style="animation-delay:${i*0.06}s">
      <div class="dest-card-img">
        <img src="${d.img}" alt="${d.name}" loading="lazy"/>
        <span class="dest-card-tag">${d.mood}</span>
        <button class="dest-card-bm ${savedClass}" onclick="toggleFav(event,${d.id})">${saved}</button>
      </div>
      <div class="dest-card-body">
        <div class="dest-card-name">${d.name}</div>
        <div class="dest-card-meta">
          <span class="dest-card-loc">📍 ${d.loc}</span>
          <span class="dest-card-rating">⭐ ${d.rating}</span>
        </div>
        <button class="dest-card-more" onclick="openModal(${d.id})">Lihat Detail →</button>
      </div>
    </div>`;
}

function renderTrending() {
  const sorted = [...destinations].sort((a,b) => b.popular - a.popular).slice(0,6);
  document.getElementById('trendingRow').innerHTML = sorted.map((d,i) => `
    <div class="trending-card" onclick="openModal(${d.id})" style="animation-delay:${i*0.07}s">
      <img src="${d.img}" alt="${d.name}" loading="lazy"/>
      <div class="trending-num">${i+1}</div>
      <div class="trending-info">
        <div class="trending-name">${d.name}</div>
        <div class="trending-sub">📍 ${d.loc} · ⭐ ${d.rating}</div>
      </div>
    </div>`).join('');
}

function filterMood(mood, btn) {
  currentMood = mood === 'all' ? 'all' : mood;
  if (btn) {
    btn.closest('.mood-row').querySelectorAll('.mood-chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
  }
  applyFilters();
  if (!btn) showPage('destinations');
}

function liveSearch(val) { searchQuery = val.toLowerCase(); applyFilters(); }

function syncSearch(val) {
  ['heroSearch','navSearch','destSearch'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== val) el.value = val;
  });
}

function filterRating(val) { ratingFilter = val; applyFilters(); }
function filterSort(val) { sortMode = val; applyFilters(); }

function applyFilters() {
  let data = [...destinations];
  if (currentMood !== 'all') data = data.filter(d => d.mood === currentMood);
  if (searchQuery) data = data.filter(d => d.name.toLowerCase().includes(searchQuery) || d.loc.toLowerCase().includes(searchQuery) || d.mood.toLowerCase().includes(searchQuery));
  if (ratingFilter !== 'all') data = data.filter(d => d.rating >= parseFloat(ratingFilter));
  if (sortMode === 'rating') data.sort((a,b) => b.rating - a.rating);
  else if (sortMode === 'name') data.sort((a,b) => a.name.localeCompare(b.name));
  else if (sortMode === 'popular') data.sort((a,b) => b.popular - a.popular);
  renderGrid('featuredGrid', data.slice(0,6));
  renderGrid('allGrid', data);
}

function toggleFav(e, id) {
  e.stopPropagation();
  if (favorites[id]) delete favorites[id]; else favorites[id] = destinations.find(d => d.id === id);
  updateFavBadge(); applyFilters();
  if (currentModalId === id) updateModalFavBtn();
}

function toggleFavFromModal() {
  const id = currentModalId;
  if (favorites[id]) delete favorites[id]; else favorites[id] = destinations.find(d => d.id === id);
  updateFavBadge(); updateModalFavBtn(); applyFilters();
}

function updateFavBadge() {
  const count = Object.keys(favorites).length;
  const badge = document.getElementById('fav-badge');
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
  badge.textContent = count;
}

function updateModalFavBtn() {
  const btn = document.getElementById('modalFavBtn');
  if (!btn) return;
  if (favorites[currentModalId]) { btn.textContent = '💛 Tersimpan di Favorit'; btn.classList.add('saved'); }
  else { btn.textContent = '🔖 Simpan ke Favorit'; btn.classList.remove('saved'); }
}

function renderFavorites() {
  const keys = Object.keys(favorites);
  const grid = document.getElementById('favGrid');
  const empty = document.getElementById('favEmpty');
  if (keys.length === 0) { empty.classList.remove('hidden'); grid.innerHTML = ''; }
  else { empty.classList.add('hidden'); renderGrid('favGrid', keys.map(k => favorites[k])); }
  document.getElementById('pstat-saved').textContent = keys.length;
}

function openModal(id) {
  const d = destinations.find(x => x.id === id);
  if (!d) return;
  currentModalId = id;
  document.getElementById('modalImg').src = d.img;
  document.getElementById('modalName').textContent = d.name;
  document.getElementById('modalLoc').textContent = '📍 ' + d.loc;
  document.getElementById('modalRating').textContent = '⭐ ' + d.rating;
  document.getElementById('modalTag').textContent = d.mood;
  document.getElementById('modalDesc').textContent = d.desc;
  document.getElementById('modalTime').textContent = d.time;
  document.getElementById('modalPrice').textContent = d.price;
  document.getElementById('modalDur').textContent = d.dur;
  updateModalFavBtn();
  document.getElementById('modalOverlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modalOverlay') && !e.target.classList.contains('modal-close')) return;
  document.getElementById('modalOverlay').classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal({}); });