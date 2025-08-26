let links = document.querySelectorAll("header ul a");

function bcg(event){
    event.preventDefault();

    links.forEach(link => link.classList.remove('active'));
    let link = event.currentTarget; // يضمن ناخد الرابط نفسه
    link.classList.add('active');

    if(link.classList.contains('h')){
        window.location.href = '#homee';
    } else {
        window.location.href = '#models';
    }
}

let img1=document.querySelector('.main i');
let but = document.getElementById('toTop');
window.onscroll = function () {
    let value = scrollY;

    img1.style.right = value * 1 + 'px';
    img1.style.scale = '1.1';

    if (value >= 600) {
        // لما تنزل تحت 600 بيكسل يظهر
        but.classList.add('activate');
       
    } else {
        // لو فوق 600 يخفيه
        but.classList.remove('activate');
    }
}

but.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // يخليها تطلع تدريجي
    });
}

const iPhones = [
  { model: "iPhone 11",        year: 2019, series: "11", size: "Standard" },
  { model: "iPhone 11 Pro",    year: 2019, series: "11", size: "Pro" },
  { model: "iPhone 11 Pro Max",year: 2019, series: "11", size: "Pro Max" },
  { model: "iPhone SE (2nd Gen)", year: 2020, series: "SE", size: "Standard" },
  { model: "iPhone 12 mini",   year: 2020, series: "12", size: "mini" },
  { model: "iPhone 12",        year: 2020, series: "12", size: "Standard" },
  { model: "iPhone 12 Pro",    year: 2020, series: "12", size: "Pro" },
  { model: "iPhone 12 Pro Max",year: 2020, series: "12", size: "Pro Max" },
  { model: "iPhone 13 mini",   year: 2021, series: "13", size: "mini" },
  { model: "iPhone 13",        year: 2021, series: "13", size: "Standard" },
  { model: "iPhone 13 Pro",    year: 2021, series: "13", size: "Pro" },
  { model: "iPhone 13 Pro Max",year: 2021, series: "13", size: "Pro Max" },
  { model: "iPhone SE (3rd Gen)", year: 2022, series: "SE", size: "Standard" },
  { model: "iPhone 14",        year: 2022, series: "14", size: "Standard" },
  { model: "iPhone 14 Plus",   year: 2022, series: "14", size: "Plus" },
  { model: "iPhone 14 Pro",    year: 2022, series: "14", size: "Pro" },
  { model: "iPhone 14 Pro Max",year: 2022, series: "14", size: "Pro Max" },
  { model: "iPhone 15",        year: 2023, series: "15", size: "Standard" },
  { model: "iPhone 15 Plus",   year: 2023, series: "15", size: "Plus" },
  { model: "iPhone 15 Pro",    year: 2023, series: "15", size: "Pro" },
  { model: "iPhone 15 Pro Max",year: 2023, series: "15", size: "Pro Max" },
  { model: "iPhone 16",        year: 2024, series: "16", size: "Standard" },
  { model: "iPhone 16 Plus",   year: 2024, series: "16", size: "Plus" },
  { model: "iPhone 16 Pro",    year: 2024, series: "16", size: "Pro" },
  { model: "iPhone 16 Pro Max",year: 2024, series: "16", size: "Pro Max" },
];

const iphones = [
  {
    name: "iPhone 11",
    year: 2019,
    specs: {
      display: "6.1-inch Liquid Retina HD (1792×828 IPS LCD)",
      chip: "A13 Bionic, 4 GB RAM",
      camera: "Dual 12 MP (Wide, Ultra Wide), 4K@60fps video, Night mode, Deep Fusion",
      battery: "3110 mAh (~17 hrs video playback)",
      storage: ["64GB", "128GB", "256GB"],
    },
    colors: ["Purple", "Yellow", "Green", "Black", "White", "Red"]
  },
  {
    name: "iPhone 11 Pro",
    year: 2019,
    specs: {
      display: "5.8-inch OLED (2436×1125)",
      chip: "A13 Bionic, 6 GB RAM",
      camera: "Triple 12 MP (Wide, Ultra Wide, Telephoto), OIS, 4K video",
      battery: "Approx. 3190 mAh",
      storage: ["64GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Space Gray", "Silver", "Gold", "Midnight Green"]
  },
  {
    name: "iPhone 11 Pro Max",
    year: 2019,
    specs: {
      display: "6.5-inch OLED (2688×1242)",
      chip: "A13 Bionic, 6 GB RAM",
      camera: "Same triple-camera system as Pro",
      battery: "Larger than Pro (~3500 mAh+)",
      storage: ["64GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Space Gray", "Silver", "Gold", "Midnight Green"]
  },
  {
    name: "iPhone SE (2nd Gen)",
    year: 2020,
    specs: {
      display: "4.7-inch Retina HD",
      chip: "A13 Bionic",
      camera: "12 MP Wide, Portrait Mode, 4K video",
      battery: "Similar to iPhone 8 (~1821 mAh)",
      storage: ["64GB", "128GB", "256GB"],
      waterResistance: "IP67"
    },
    colors: ["Black", "White", "Red"]
  },
  {
    name: "iPhone 12 mini",
    year: 2020,
    specs: {
      display: "5.4-inch Super Retina XDR OLED",
      chip: "A14 Bionic",
      camera: "Dual 12 MP (Wide, Ultra Wide), Night mode, Deep Fusion, 4K video",
      battery: "Smaller (~2227 mAh)",
      storage: ["64GB", "128GB", "256GB"],
      waterResistance: "IP68"
    },
    colors: ["Black", "White", "Red", "Green", "Blue", "Purple"]
  },
  {
    name: "iPhone 12",
    year: 2020,
    specs: {
      display: "6.1-inch Super Retina XDR OLED",
      chip: "A14 Bionic",
      camera: "Same dual system as mini",
      battery: "Around 2815 mAh",
      storage: ["64GB", "128GB", "256GB"],
      waterResistance: "IP68"
    },
    colors: ["Black", "White", "Red", "Green", "Blue", "Purple"]
  },
  {
    name: "iPhone 12 Pro",
    year: 2020,
    specs: {
      display: "6.1-inch Super Retina XDR OLED",
      chip: "A14 Bionic",
      camera: "Triple 12 MP (Wide, Ultra Wide, Telephoto) + LiDAR",
      battery: "~2815 mAh",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Graphite", "Silver", "Gold", "Pacific Blue"]
  },
  {
    name: "iPhone 12 Pro Max",
    year: 2020,
    specs: {
      display: "6.7-inch OLED",
      chip: "A14 Bionic",
      camera: "Best triple-camera system of the line",
      battery: "Largest in 12 series (~3687 mAh)",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Graphite", "Silver", "Gold", "Pacific Blue"]
  },
  {
    name: "iPhone 13 mini",
    year: 2021,
    specs: {
      display: "5.4-inch Super Retina XDR OLED",
      chip: "A15 Bionic",
      camera: "Dual 12 MP (Wide, Ultra Wide), Sensor-shift OIS",
      battery: "Improved (~2438 mAh)",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Pink", "Blue", "Midnight", "Starlight", "Red", "Green"]
  },
  {
    name: "iPhone 13",
    year: 2021,
    specs: {
      display: "6.1-inch OLED",
      chip: "A15 Bionic",
      camera: "Same dual system as mini",
      battery: "~3240 mAh",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Pink", "Blue", "Midnight", "Starlight", "Red", "Green"]
  },
  {
    name: "iPhone 13 Pro",
    year: 2021,
    specs: {
      display: "6.1-inch ProMotion OLED (120Hz)",
      chip: "A15 Bionic",
      camera: "Triple 12 MP + LiDAR, Macro mode",
      battery: "~3095 mAh",
      storage: ["128GB", "256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Graphite", "Gold", "Silver", "Sierra Blue", "Alpine Green"]
  },
  {
    name: "iPhone 13 Pro Max",
    year: 2021,
    specs: {
      display: "6.7-inch ProMotion OLED",
      chip: "A15 Bionic",
      camera: "Same as Pro with bigger sensor",
      battery: "~4352 mAh",
      storage: ["128GB", "256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Graphite", "Gold", "Silver", "Sierra Blue", "Alpine Green"]
  },
  {
    name: "iPhone SE (3rd Gen)",
    year: 2022,
    specs: {
      display: "4.7-inch Retina HD",
      chip: "A15 Bionic",
      camera: "12 MP Wide, Portrait",
      battery: "~2018 mAh",
      storage: ["64GB", "128GB", "256GB"],
      waterResistance: "IP67"
    },
    colors: ["Black", "White", "Red"]
  },
  {
    name: "iPhone 14",
    year: 2022,
    specs: {
      display: "6.1-inch OLED",
      chip: "A15 Bionic (5-core GPU)",
      camera: "Dual 12 MP with Photonic Engine",
      battery: "~3279 mAh",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Midnight", "Starlight", "Blue", "Purple", "Yellow", "Red"]
  },
  {
    name: "iPhone 14 Plus",
    year: 2022,
    specs: {
      display: "6.7-inch OLED",
      chip: "A15 Bionic (5-core GPU)",
      camera: "Same dual system as iPhone 14",
      battery: "Larger (~4323 mAh)",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Midnight", "Starlight", "Blue", "Purple", "Yellow", "Red"]
  },
  {
    name: "iPhone 14 Pro",
    year: 2022,
    specs: {
      display: "6.1-inch ProMotion OLED + Dynamic Island",
      chip: "A16 Bionic",
      camera: "Triple 48 MP + 12 MP + 12 MP + LiDAR",
      battery: "~3200 mAh",
      storage: ["128GB", "256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Deep Purple", "Gold", "Silver", "Space Black"]
  },
  {
    name: "iPhone 14 Pro Max",
    year: 2022,
    specs: {
      display: "6.7-inch ProMotion OLED + Dynamic Island",
      chip: "A16 Bionic",
      camera: "Same as Pro with better zoom",
      battery: "~4323 mAh",
      storage: ["128GB", "256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Deep Purple", "Gold", "Silver", "Space Black"]
  },
  {
    name: "iPhone 15",
    year: 2023,
    specs: {
      display: "6.1-inch OLED + Dynamic Island",
      chip: "A16 Bionic",
      camera: "Dual 48 MP + 12 MP",
      battery: "~3279 mAh",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Black", "Blue", "Green", "Yellow", "Pink"]
  },
  {
    name: "iPhone 15 Plus",
    year: 2023,
    specs: {
      display: "6.7-inch OLED + Dynamic Island",
      chip: "A16 Bionic",
      camera: "Same dual system as 15",
      battery: "Larger (~4383 mAh)",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Black", "Blue", "Green", "Yellow", "Pink"]
  },
  {
    name: "iPhone 15 Pro",
    year: 2023,
    specs: {
      display: "6.1-inch ProMotion OLED + Dynamic Island",
      chip: "A17 Pro",
      camera: "Triple + LiDAR",
      battery: "~3200 mAh",
      storage: ["128GB", "256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Black Titanium", "White Titanium", "Blue Titanium", "Natural Titanium"]
  },
  {
    name: "iPhone 15 Pro Max",
    year: 2023,
    specs: {
      display: "6.7-inch ProMotion OLED + Dynamic Island",
      chip: "A17 Pro",
      camera: "Triple + 5x Telephoto + LiDAR",
      battery: "~4383 mAh",
      storage: ["256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Black Titanium", "White Titanium", "Blue Titanium", "Natural Titanium"]
  },
  {
    name: "iPhone 16",
    year: 2024,
    specs: {
      display: "6.1-inch OLED (USB-C introduced)",
      chip: "A18 (8 GB RAM)",
      camera: "48 MP Hybrid + 12 MP Ultra Wide",
      battery: "~30 hr video playback",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Pink", "White", "Blue", "Black", "Green"]
  },
  {
    name: "iPhone 16 Plus",
    year: 2024,
    specs: {
      display: "6.7-inch OLED",
      chip: "A18 (8 GB RAM)",
      camera: "Same as iPhone 16",
      battery: "~Longer than 16",
      storage: ["128GB", "256GB", "512GB"],
      waterResistance: "IP68"
    },
    colors: ["Pink", "White", "Blue", "Black", "Green"]
  },
  {
    name: "iPhone 16 Pro",
    year: 2024,
    specs: {
      display: "6.3-inch ProMotion OLED + Dynamic Island",
      chip: "A18 Pro (8 GB RAM)",
      camera: "Triple + LiDAR + 5× Telephoto (tetraprism)",
      battery: "~27 hr video / 22 hr streaming / 85 hr audio",
      storage: ["128GB", "256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Desert Titanium", "Natural Titanium", "White Titanium", "Black Titanium"]
  },
  {
    name: "iPhone 16 Pro Max",
    year: 2024,
    specs: {
      display: "6.9-inch Super Retina XDR OLED + Dynamic Island (120 Hz, Always-On)",
      chip: "A18 Pro (8 GB RAM)",
      camera: "48 MP Fusion + 48 MP Ultra Wide + 12 MP Telephoto, Camera Control, 4K@120fps Dolby Vision",
      battery: "Up to 33 hr video / 29 hr streaming / 105 hr audio",
      storage: ["256GB", "512GB", "1TB"],
      waterResistance: "IP68"
    },
    colors: ["Desert Titanium", "White Titanium", "Natural Titanium", "Desert Titanium"]
  }
];

// نجعل iphones array متاح عالمياً
window.iphones = iphones;

function phones() {
  const container = document.getElementById("phones-container");
  if (!container) return; // نتأكد من وجود العنصر
  
  for (let i = 0; i < iPhones.length; i++) {
    const phone = iPhones[i];

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h2>${phone.model}</h2>
      <p><b>Year:</b> ${phone.year}</p>
      <p><b>Series:</b> ${phone.series}</p>
      <p><b>Size:</b> ${phone.size}</p>
    `;

    card.onclick = function () {
     window.location.href = `model.html?index=${i}`;
    };

    container.appendChild(card);
  }
}

// ننتظر حتى يتم تحميل الصفحة ثم نستدعي phones()
document.addEventListener('DOMContentLoaded', function() {
  phones();
});
console.log("fun.js loaded");
console.log("iphones array length:", iphones.length);
console.log("window.iphones available:", window.iphones ? 'Yes' : 'No');