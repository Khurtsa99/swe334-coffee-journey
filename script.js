// ===== 02 Миний аялал: картууд массиваас үүснэ =====
const journey = [
  {
    stage: "1-р шат",
    title: "HTML + CSS",
    learned: "Div-ээр бүхнийг барихын оронд header, main, section гэсэн семантик таг ашиглахыг сурсан. Grid нэг мөрөөр responsive layout хийж чаддагийг мэдээд гайхсан.",
    code: `.grid {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(250px, 1fr));\n}`
  },
  {
    stage: "2-р шат",
    title: "JavaScript",
    learned: "DOM-ийг гараар өөрчлөхийн оронд өгөгдлөө массивт хадгалаад, түүнээсээ дэлгэцээ зурдаг сэтгэлгээнд орсон. Энэ хуудасны картууд ч ингэж үүссэн.",
    code: `items.forEach(item => {\n  const li = document.createElement("li");\n  li.textContent = item.name;\n  list.append(li);\n});`
  },
  {
    stage: "3-р шат",
    title: "React",
    learned: "UI-г жижиг компонентуудад хувааж, useState-ээр төлөв удирдахыг сурсан. ZenFlow төслийн хичээлийн картуудыг нэг компонентоор олон дахин ашигласан.",
    code: `const [count, setCount] = useState(0);\n<button onClick={() => setCount(count + 1)}>\n  {count}\n</button>`
  },
  {
    stage: "5-р шат",
    title: "API ба өгөгдөл",
    learned: "fetch болон async/await-аар өгөгдөл татаж, ачаалж байх, алдаа гарах, амжилттай болох гэсэн 3 төлөвийг заавал харуулах ёстойг ойлгосон.",
    code: `try {\n  const res = await fetch(url);\n  const data = await res.json();\n} catch (err) {\n  setError(err.message);\n}`
  },
  {
    stage: "6-р шат",
    title: "Өгөгдлийн сан ба SQL",
    learned: "Supabase дээр хүснэгт үүсгэж, хүснэгтүүдийг foreign key-ээр холбохыг сурсан. ISM Digital Museum дээр анх удаа жинхэнэ өгөгдлийн сантай ажилласан.",
    code: `const { data } = await supabase\n  .from("classes")\n  .select("*, trainer(name)")\n  .order("date");`
  },
  {
    stage: "8-р шат",
    title: "Нэвтрэлт ба аюулгүй байдал",
    learned: "Нэвтрэлтийг frontend дээр нуух нь хамгаалалт биш гэдгийг ойлгосон. Жинхэнэ хамгаалалт нь Supabase-ийн RLS бодлого дээр, өгөгдлийн сангийн түвшинд байдаг.",
    code: `create policy "own bookings"\non bookings for select\nusing (auth.uid() = user_id);`
  },
  {
    stage: "9-р шат",
    title: "Deploy ба production",
    learned: "GitHub руу push хийхэд Vercel автоматаар deploy хийдэг урсгалыг сурсан. Нууц түлхүүрээ .env-д хадгалж, Vercel дээр тусад нь тохируулдаг болсон.",
    code: `git add .\ngit commit -m "feat: coffee section"\ngit push origin main\n# → Vercel автоматаар deploy`
  },
  {
    stage: "11-р шат",
    title: "Хүртээмж",
    learned: "Input бүрд label, зураг бүрд alt өгөх нь дэлгэц уншигч ашигладаг хүнд сайтыг ойлгомжтой болгодог. Мөн гарын Tab товчоор бүх зүйлд хүрч чаддаг байх ёстой.",
    code: `<label for="name">Нэр</label>\n<input id="name" type="text">\n<img src="me.png" alt="Хурцболдын зураг">`
  }
];

const grid = document.getElementById("journey-grid");
journey.forEach(item => {
  const card = document.createElement("article");
  card.className = "journey-card";

  const stage = document.createElement("span");
  stage.className = "stage";
  stage.textContent = item.stage;

  const h3 = document.createElement("h3");
  h3.textContent = item.title;

  const p = document.createElement("p");
  p.textContent = item.learned;

  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.textContent = item.code;
  pre.append(code);

  card.append(stage, h3, p, pre);
  grid.append(card);
});

// ===== 05 Кофе хандив =====
const PRICE = 5000;
const STORAGE_KEY = "coffee-supporters";
const fmt = n => n.toLocaleString("en-US") + "₮";

const sizeButtons = document.querySelectorAll(".size-btn");
const form = document.getElementById("coffee-form");
const nameInput = document.getElementById("donor-name");
const msgInput = document.getElementById("donor-message");
const errorEl = document.getElementById("form-error");
const thanksEl = document.getElementById("thanks");
const donateBtn = document.getElementById("donate-btn");
const listEl = document.getElementById("supporters-list");
const totalEl = document.getElementById("total");
const emptyNote = document.getElementById("empty-note");

let selectedCups = 1;

function loadSupporters() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveSupporters(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* localStorage боломжгүй орчинд алдаа гаргахгүй */
  }
}

let supporters = loadSupporters();

// Кофены хэмжээ сонгох: сонгосон товч тодорно
sizeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    selectedCups = Number(btn.dataset.cups);
    donateBtn.textContent = `Хандивлах · ${fmt(selectedCups * PRICE)}`;
  });
});

function renderSupporters(highlightFirst = false) {
  listEl.innerHTML = ""; // зөвхөн жагсаалтыг цэвэрлэнэ, хэрэглэгчийн текст энд орохгүй
  supporters.forEach((s, i) => {
    const li = document.createElement("li");
    li.className = "supporter" + (highlightFirst && i === 0 ? " new" : "");

    const head = document.createElement("div");
    head.className = "supporter-head";
    const name = document.createElement("span");
    name.textContent = s.name; // textContent — innerHTML биш
    const cups = document.createElement("span");
    cups.className = "supporter-cups";
    cups.textContent = `${"☕".repeat(s.cups)} ${fmt(s.cups * PRICE)}`;
    head.append(name, cups);
    li.append(head);

    if (s.message) {
      const msg = document.createElement("p");
      msg.className = "supporter-msg";
      msg.textContent = s.message; // textContent — innerHTML биш
      li.append(msg);
    }

    const date = document.createElement("span");
    date.className = "supporter-date";
    date.textContent = new Date(s.date).toLocaleString("mn-MN");
    li.append(date);

    listEl.append(li);
  });

  const totalCups = supporters.reduce((sum, s) => sum + s.cups, 0);
  totalEl.textContent = `☕ ${totalCups} кофе · ${fmt(totalCups * PRICE)}`;
  emptyNote.hidden = supporters.length > 0;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const message = msgInput.value.trim();

  if (!name) {
    errorEl.textContent = "Нэрээ бичнэ үү.";
    nameInput.classList.add("invalid");
    nameInput.focus();
    thanksEl.textContent = "";
    return;
  }

  errorEl.textContent = "";
  nameInput.classList.remove("invalid");

  supporters.unshift({ name, message, cups: selectedCups, date: Date.now() });
  saveSupporters(supporters);
  renderSupporters(true);

  thanksEl.textContent = `Баярлалаа, ${name}! ${selectedCups} кофе ирлээ ☕💛`;
  form.reset();
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    errorEl.textContent = "";
    nameInput.classList.remove("invalid");
  }
});

renderSupporters();

// Дансны дугаар хуулах
const copyBtn = document.getElementById("copy-bank");
copyBtn.addEventListener("click", async () => {
  const number = document.getElementById("bank-number").textContent.trim();
  try {
    await navigator.clipboard.writeText(number);
    copyBtn.textContent = "✅ Хуулсан";
  } catch {
    copyBtn.textContent = "Гараар хуулна уу";
  }
  setTimeout(() => { copyBtn.textContent = "📋 Хуулах"; }, 2000);
});
