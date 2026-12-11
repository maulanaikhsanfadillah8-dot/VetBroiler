// DATA BASE PENYAKIT (8 PENYAKIT BROILER)
const PREVIOUS_SYSTEM_REPORTED_ACCURACY = "94.8%";

const diseases = {
  P01: {
    name: "Newcastle Disease (ND)",
    latin: "Tetelo / Pseudo Fowl Pest",
    desc: "Penyakit viral yang sangat menular yang menyerang organ pernapasan, pencernaan, dan sistem saraf pusat ayam broiler.",
    treatment:
      "Isolasi ketat ternak terinfeksi. Berikan vitamin imunostimulan, antibiotik pencegah infeksi sekunder, dan pemusnahan bangkai ayam mati.",
    prevention:
      "Vaksinasi rutin ND (ND Live/Kill), desinfeksi kandang harian, pembatasan akses lalu lintas peternakan.",
  },
  P02: {
    name: "Chronic Respiratory Disease (CRD)",
    latin: "Penyakit Ngorok / Mycoplasmosis",
    desc: "Penyakit pernapasan menahun pada ayam akibat Mycoplasma gallisepticum yang ditandai dengan ngorok dan lendir hidung.",
    treatment:
      "Pemberian antibiotik spektrum luas golongan Tylosin, Oxytetracycline, atau Enrofloxacin sesuai dosis veteriner.",
    prevention:
      "Menjaga kualitas sirkulasi udara kandang, kurangi kadar amonia dengan menjaga sekam/litter tetap kering.",
  },
  P03: {
    name: "Coccidiosis",
    latin: "Berak Darah / Eimeria tenella",
    desc: "Penyakit pencernaan akibat parasit protozoa Coccidia yang merusak dinding usus ayam sehingga kotoran bercampur darah.",
    treatment:
      "Pemberian koksidiostat/koksidiosida (Sulfaquinoxaline, Amprolium) melalui air minum ternak.",
    prevention:
      "Menjaga kebersihan alas kandang (litter), cegah kebocoran tempat minum agar kandang tidak lembab.",
  },
  P04: {
    name: "Gumboro (IBD)",
    latin: "Infectious Bursal Disease",
    desc: "Penyakit virus yang menyerang bursa fabricius dan merusak sistem kekebalan tubuh ayam broiler usia muda.",
    treatment:
      "TIDAK ada obat spesifik virus. Berikan suplemen gula merah, vitamin C, dan elektrolit untuk menjaga daya tahan tubuh.",
    prevention:
      "Vaksinasi IBD aktif pada usia yang tepat, tingkatkan sanitasi dan biosekuritas kandang.",
  },
  P05: {
    name: "Coryza (Snot)",
    latin: "Avibacterium paragallinarum",
    desc: "Infeksi bakteri pada saluran pernapasan atas yang menyebabkan muka ayam bengkak dan keluar mukus berbau busuk.",
    treatment:
      "Pemberian antibiotik injeksi atau oral (Sulfamethoxazole, Trimethoprim, Ampicillin).",
    prevention:
      "Menjaga kepadatan kandang ideal, hindari angin langsung berhembus dingin ke tubuh ayam.",
  },
  P06: {
    name: "Infectious Bronchitis (IB)",
    latin: "Coronavirus Avian",
    desc: "Penyakit saluran pernapasan akut yang cepat menular pada ayam muda dengan gejala batuk dan bersin parah.",
    treatment:
      "Pemberian pemanas tambahan di kandang, suplemen multivitamin komplek untuk percepatan pemulihan.",
    prevention:
      "Vaksinasi IB berkala dan penerapan ketat protokol sanitasi sarana ternak.",
  },
  P07: {
    name: "Avian Influenza (AI)",
    latin: "Flu Burung / Highly Pathogenic Avian Influenza",
    desc: "Penyakit virus zoonosis yang sangat ganas, menyebabkan jengger kebiruan, kematian mendadak dalam jumlah besar.",
    treatment:
      "TIDAK ADA PENGOBATAN. Melaporkan segera ke dinas peternakan setempat untuk prosedur depopulasi / stamping out.",
    prevention:
      "Biosekuritas super ketat, vaksinasi AI rutin, sterilisasi truk pakan dan peralatan ternak.",
  },
  P08: {
    name: "Fowl Cholera (Kolera Unggas)",
    latin: "Pasteurella multocida",
    desc: "Infeksi bakteri sistemik yang menimbulkan persendian bengkak, diare hijau berbusa, dan jengger membengkak.",
    treatment:
      "Pemberian antibiotik gol. Penicillin, Tetracycline, atau Sulfonamide.",
    prevention:
      "Menjaga kebersihan lingkungan, pemberantasan vektor tikus dan serangga di kandang.",
  },
};

// ===== DATASET LATIH C4.5 =====
const ATTRS = [
  {
    title: "Gangguan Pernapasan",
    q: "Apakah ayam mengalami gangguan pernapasan seperti ngorok, bersin, atau batuk sesak?",
  },
  {
    title: "Pembengkakan Muka",
    q: "Apakah muka/mata ayam bengkak dan keluar lendir berbau busuk dari hidung atau paruh?",
  },
  {
    title: "Gejala Saraf",
    q: "Apakah ada gejala saraf seperti leher terputar, kaki lumpuh, atau jalan gemetar?",
  },
  {
    title: "Jengger & Pial Kebiruan",
    q: "Apakah jengger dan pial ayam berwarna kebiruan/kehitaman?",
  },
  {
    title: "Feses Hijau Berair",
    q: "Apakah kotoran ayam berwarna hijau terang dan berair?",
  },
  {
    title: "Feses Berdarah",
    q: "Apakah kotoran ayam bercampur darah segar atau merah kecoklatan encer?",
  },
  { title: "Feses Putih Kapur", q: "Apakah ayam berak putih kapur basah?" },
  {
    title: "Persendian Bengkak",
    q: "Apakah persendian/lutut ayam bengkak sehingga ayam pincang?",
  },
  {
    title: "Lesu & Nafsu Makan Turun",
    q: "Apakah ayam sangat lesu, bulu berdiri, dan nafsu makan turun drastis?",
  },
  {
    title: "Kematian Mendadak",
    q: "Apakah terjadi kematian mendadak dalam jumlah banyak?",
  },
];

const DATASET = [
  "1010110011:P01",
  "1010000010:P01",
  "1010100011:P01",
  "1000100011:P01",
  "1010000000:P01",
  "1000000000:P02",
  "1000000010:P02",
  "1000000000:P02",
  "1000000010:P02",
  "1000000000:P02",
  "0000010010:P03",
  "0000010000:P03",
  "0000010010:P03",
  "0000010000:P03",
  "0000010010:P03",
  "0000001010:P04",
  "0000001011:P04",
  "0000001010:P04",
  "0000001010:P04",
  "0000001000:P04",
  "1100000000:P05",
  "1100000010:P05",
  "1100000000:P05",
  "1100000010:P05",
  "1100100000:P05",
  "1000100010:P06",
  "1000100000:P06",
  "1000100010:P06",
  "1000100010:P06",
  "1000001000:P06",
  "1001000011:P07",
  "1001000011:P07",
  "1101000011:P07",
  "0001000011:P07",
  "1011000011:P07",
  "0000100111:P08",
  "0000100110:P08",
  "0001000111:P08",
  "0000100100:P08",
  "1000100110:P08",
];

const rows = DATASET.map((s) => {
  const [b, c] = s.split(":");
  return { x: b.split("").map(Number), c };
});

// ===== MESIN C4.5 =====
const counts = (rs) =>
  rs.reduce((o, r) => ((o[r.c] = (o[r.c] || 0) + 1), o), {});

const entropy = (rs) =>
  Object.values(counts(rs)).reduce(
    (s, v) => s - (v / rs.length) * Math.log2(v / rs.length),
    0,
  );

function split(rs, a) {
  const y = rs.filter((r) => r.x[a]);
  const n = rs.filter((r) => !r.x[a]);
  const w = y.length / rs.length;
  const gain =
    entropy(rs) -
    (y.length ? w * entropy(y) : 0) -
    (n.length ? (1 - w) * entropy(n) : 0);
  const si =
    w > 0 && w < 1 ? -(w * Math.log2(w) + (1 - w) * Math.log2(1 - w)) : 0;
  return { a, y, n, gain, si, ratio: si ? gain / si : 0 };
}

const treeNodes = {};
const rulesData = [];
let nodeCounter = 0;

function build(rs, used, path, id, pathGains = []) {
  const entries = Object.entries(counts(rs)).sort((p, q) => q[1] - p[1]);
  const cls = entries[0][0];
  const cnt = entries[0][1];
  const cands = ATTRS.map((_, i) => i)
    .filter((i) => !used.includes(i))
    .map((i) => split(rs, i))
    .filter((s) => s.gain > 0 && s.y.length && s.n.length);

  if (!cands.length) {
    rulesData.push({
      id: "R" + (rulesData.length + 1),
      cond: path,
      result: diseases[cls].name,
      code: cls,
      conf: Math.round((cnt / rs.length) * 100),
      n: rs.length,
      infoGain: pathGains.length ? pathGains[pathGains.length - 1] : null,
    });
    return "leaf_" + cls;
  }

  const avg = cands.reduce((s, c) => s + c.gain, 0) / cands.length;
  const best = cands
    .filter((c) => c.gain >= avg - 1e-9)
    .sort((p, q) => q.ratio - p.ratio)[0];
  const at = ATTRS[best.a];
  const nextPathGains = [...pathGains, best.gain];
  const yes = build(
    best.y,
    [...used, best.a],
    [...path, at.title + ": YA"],
    "n" + ++nodeCounter,
    nextPathGains,
  );
  const no = build(
    best.n,
    [...used, best.a],
    [...path, at.title + ": TIDAK"],
    "n" + ++nodeCounter,
    nextPathGains,
  );
  treeNodes[id] = {
    title: at.title,
    question: at.q,
    gain: best.ratio.toFixed(3),
    yes,
    no,
  };
  return id;
}

build(rows, [], [], "root");

let currentNodeId = "root";
let userAnswers = [];

// ===== TAMPILAN =====
const set = (id, text) => {
  const element = document.getElementById(id);
  if (element) element.innerText = text;
};

function switchTab(id) {
  document.querySelectorAll(".sec").forEach((section) => {
    section.classList.toggle("on", section.id === "sec-" + id);
  });
  document.querySelectorAll("nav button").forEach((button) => {
    button.classList.toggle("on", button.dataset.tab === id);
  });
  window.scrollTo(0, 0);
}

function startConsultation() {
  currentNodeId = "root";
  userAnswers = [];
  document.getElementById("wizard-box").classList.remove("hid");
  document.getElementById("result-box").classList.add("hid");
  switchTab("diagnosa");
  renderQuestion();
}

function renderQuestion() {
  const node = treeNodes[currentNodeId];
  set("node-title", node.title);
  set("question-text", node.question);
  set("gain-badge", `Gain Ratio simpul ini: ${node.gain}`);
  set("step-number", String(userAnswers.length + 1).padStart(2, "0"));
  document
    .getElementById("btn-back")
    .classList.toggle("hid", !userAnswers.length);
  document.getElementById("tree-history").innerHTML = userAnswers.length
    ? userAnswers
        .map(
          (answer) =>
            `<li><span>${answer.questionShort}</span><b class="${answer.val ? "y" : "n"}">${answer.val ? "YA" : "TIDAK"}</b></li>`,
        )
        .join("")
    : '<li class="empty">Belum ada jawaban.</li>';
}

function goBack() {
  if (!userAnswers.length) return;
  currentNodeId = userAnswers.pop().nodeId;
  renderQuestion();
}

function answerTree(isYes) {
  const node = treeNodes[currentNodeId];
  userAnswers.push({
    nodeId: currentNodeId,
    questionShort: node.title,
    val: isYes,
  });
  const next = isYes ? node.yes : node.no;
  if (next.startsWith("leaf_")) {
    showDiagnosisResult(next.replace("leaf_", ""));
  } else {
    currentNodeId = next;
    renderQuestion();
  }
}

function showDiagnosisResult(code) {
  const disease = diseases[code];
  document.getElementById("wizard-box").classList.add("hid");
  document.getElementById("result-box").classList.remove("hid");
  set(
    "res-date",
    new Date().toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  );
  set("res-disease-name", disease.name);
  set("res-latin", disease.latin);
  set("res-description", disease.desc);
  set("res-treatment", disease.treatment);
  set("res-prevention", disease.prevention);

  const key = JSON.stringify(
    userAnswers.map(
      (answer) => answer.questionShort + ": " + (answer.val ? "YA" : "TIDAK"),
    ),
  );
  const rule = rulesData.find((item) => JSON.stringify(item.cond) === key);
  const cv = loocv();
  const classMetrics = cv.classes[code];
  set("res-model-accuracy", PREVIOUS_SYSTEM_REPORTED_ACCURACY);
  set(
    "res-current-accuracy",
    `LOOCV model aplikasi saat ini: ${cv.pct.toFixed(1).replace(".0", "")}% (${cv.ok}/${cv.n} kasus benar).`,
  );
  set(
    "res-class-metrics",
    `Penyakit ini — presisi: ${formatPercent(classMetrics.precision)} (${classMetrics.truePositive}/${classMetrics.predicted}); sensitivitas: ${formatPercent(classMetrics.recall)} (${classMetrics.truePositive}/${classMetrics.actual}).`,
  );
  set(
    "res-support",
    rule
      ? `Jalur ini: ${rule.n} kasus latih; hasil bukan kepastian diagnosis.`
      : "Jumlah kasus jalur ini tidak tersedia; hasil bukan kepastian diagnosis.",
  );
  document.getElementById("res-symptoms-list").innerHTML = userAnswers
    .map(
      (answer) =>
        `<li class="${answer.val ? "y" : "n"}"><span>${answer.questionShort}</span><b>${answer.val ? "Ya" : "Tidak"}</b></li>`,
    )
    .join("");
  window.scrollTo(0, 0);
}

function initDataViews() {
  document.getElementById("penyakit-cards").innerHTML = Object.keys(diseases)
    .map((code) => {
      const disease = diseases[code];
      return `<article class="row">
      <span class="code">${code}</span>
      <div><h3>${disease.name}</h3><p class="latin">${disease.latin}</p></div>
      <div>
        <p>${disease.desc}</p>
        <p class="mini"><b>Penanganan</b>${disease.treatment}</p>
        <p class="mini"><b>Pencegahan</b>${disease.prevention}</p>
      </div>
    </article>`;
    })
    .join("");

  document.getElementById("rules-list").innerHTML = rulesData
    .map(
      (rule) =>
        `<tr>
      <td class="rid">${rule.id}</td>
      <td><div class="conds">${rule.cond
        .map((condition) => {
          const yes = condition.endsWith("YA");
          return `<span class="${yes ? "y" : "n"}">${condition.replace(/: (YA|TIDAK)$/, "")}<i>${yes ? "YA" : "TIDAK"}</i></span>`;
        })
        .join("")}</div></td>
      <td><div class="res"><strong>${rule.result}</strong></div></td>
      <td class="rule-gain">${rule.infoGain === null ? "–" : rule.infoGain.toFixed(3)}</td>
    </tr>`,
    )
    .join("");
}

function buildPure(rs, used = []) {
  const entries = Object.entries(counts(rs)).sort((p, q) => q[1] - p[1]);
  const cls = entries[0][0];
  const cands = ATTRS.map((_, i) => i)
    .filter((i) => !used.includes(i))
    .map((i) => split(rs, i))
    .filter((s) => s.gain > 0 && s.y.length && s.n.length);
  if (!cands.length) return { leaf: cls };

  const avg = cands.reduce((s, c) => s + c.gain, 0) / cands.length;
  const best = cands
    .filter((c) => c.gain >= avg - 1e-9)
    .sort((p, q) => q.ratio - p.ratio)[0];
  return {
    a: best.a,
    yes: buildPure(best.y, [...used, best.a]),
    no: buildPure(best.n, [...used, best.a]),
  };
}

function loocv() {
  let ok = 0;
  const classes = Object.fromEntries(
    Object.keys(diseases).map((code) => [
      code,
      { truePositive: 0, actual: 0, predicted: 0 },
    ]),
  );
  rows.forEach((row, i) => {
    let tree = buildPure(rows.filter((_, j) => j !== i));
    while (!tree.leaf) tree = row.x[tree.a] ? tree.yes : tree.no;
    const predicted = tree.leaf;
    classes[row.c].actual++;
    classes[predicted].predicted++;
    if (predicted === row.c) {
      ok++;
      classes[row.c].truePositive++;
    }
  });
  Object.values(classes).forEach((metrics) => {
    metrics.precision = metrics.predicted
      ? metrics.truePositive / metrics.predicted
      : null;
    metrics.recall = metrics.actual
      ? metrics.truePositive / metrics.actual
      : null;
  });
  return { ok, n: rows.length, pct: (ok / rows.length) * 100, classes };
}

function formatPercent(rate) {
  return rate === null ? "—" : `${(rate * 100).toFixed(1).replace(".0", "")}%`;
}

window.onload = function () {
  initChicken();
  initDataViews();
  set("stat-nodes", String(Object.keys(treeNodes).length));
  set("stat-cases", String(rows.length));
  set("stat-acc", PREVIOUS_SYSTEM_REPORTED_ACCURACY);
  switchTab("dashboard");
};

// ===== AYAM 3D INTERAKTIF =====
function initChicken() {
  const stage = document.getElementById("stage");
  const canvas = document.getElementById("chick");
  const tip = document.getElementById("chick-tip");
  if (!stage || !canvas) return;
  if (!window.THREE) {
    stage.classList.add("model-unavailable");
    tip.innerHTML =
      "<b>Ayam 3D tidak termuat</b><span>Library Three.js gagal dimuat.</span>";
    return;
  }

  const T = THREE;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (error) {
    stage.classList.add("model-unavailable");
    tip.innerHTML =
      "<b>Ayam 3D tidak didukung</b><span>Browser perlu WebGL untuk menampilkan model.</span>";
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 50);
  camera.position.set(0, 2.7, 7.2);
  camera.lookAt(0, 1.5, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0xcfc6b0, 0.95));
  const sun = new T.DirectionalLight(0xffffff, 0.85);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const shadow = new T.Mesh(
    new T.CircleGeometry(1.9, 40),
    new T.MeshBasicMaterial({
      color: 0x101a2b,
      transparent: true,
      opacity: 0.13,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.01;
  scene.add(shadow);

  const chick = new T.Group();
  scene.add(chick);
  const parts = [];
  const sphere = (radius = 1) => new T.SphereGeometry(radius, 32, 24);

  const make = (geometry, color, part, position, scale, parent = chick) => {
    const mesh = new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({ color, roughness: 0.78 }),
    );
    mesh.position.set(...position);
    if (scale) mesh.scale.set(...scale);
    mesh.userData.part = part;
    parent.add(mesh);
    parts.push(mesh);
    return mesh;
  };

  const CREAM = 0xf6f1e4;
  const WING = 0xe6dcc3;
  const RED = 0xd9431c;
  const LEG = 0xd99a2b;

  const body = make(sphere(), CREAM, "body", [0, 1.5, 0], [1.3, 1, 1]);
  make(sphere(), WING, "wing", [-0.1, 1.55, 0.88], [0.75, 0.5, 0.16]);
  make(sphere(), WING, "wing", [-0.1, 1.55, -0.88], [0.75, 0.5, 0.16]);

  [-1, 0, 1].forEach((i) => {
    const feather = make(
      sphere(),
      i ? WING : CREAM,
      "body",
      [-1.5, 2.1, i * 0.25],
      [0.2, 0.75, 0.2],
    );
    feather.rotation.z = 0.7;
    feather.rotation.x = i * 0.25;
  });

  make(
    new T.CylinderGeometry(0.42, 0.62, 0.95, 20),
    CREAM,
    "head",
    [0.85, 2.05, 0],
  ).rotation.z = -0.3;

  const head = new T.Group();
  head.position.set(1.05, 2.55, 0);
  chick.add(head);
  make(sphere(), CREAM, "head", [0, 0, 0], [0.62, 0.6, 0.58], head);
  [0.44, -0.44].forEach((z) => {
    make(sphere(0.09), 0x101a2b, "eye", [0.34, 0.12, z], null, head);
  });
  make(
    new T.ConeGeometry(0.2, 0.6, 16),
    0xeaa23a,
    "beak",
    [0.82, -0.05, 0],
    null,
    head,
  ).rotation.z = -Math.PI / 2;

  [
    [0, 0.62, 0.19],
    [-0.22, 0.55, 0.15],
    [0.22, 0.55, 0.15],
  ].forEach(([x, y, radius]) => {
    make(sphere(radius), RED, "comb", [x, y, 0], [0.9, 1, 0.5], head);
  });
  make(sphere(0.14), RED, "comb", [0.4, -0.52, 0], [0.7, 1.5, 0.5], head);

  [0.38, -0.38].forEach((z) => {
    make(new T.CylinderGeometry(0.07, 0.07, 0.95, 12), LEG, "leg", [
      0.15,
      0.5,
      z,
    ]);
    make(new T.BoxGeometry(0.58, 0.07, 0.3), LEG, "leg", [0.38, 0.04, z]);
  });

  const info = {
    comb: [
      "Jengger & pial",
      "Kebiruan atau kehitaman bisa jadi tanda Avian Influenza (AI).",
    ],
    eye: [
      "Mata & muka",
      "Bengkak dengan lendir berbau busuk mengarah ke Coryza (snot).",
    ],
    beak: [
      "Paruh & pernapasan",
      "Ngorok, bersin, atau batuk: curigai CRD, IB, atau Newcastle Disease.",
    ],
    head: [
      "Kepala & leher",
      "Leher terputar, lumpuh, atau jalan gemetar: tanda saraf, curigai Newcastle Disease.",
    ],
    body: [
      "Perut & kotoran",
      "Kotoran berdarah: Coccidiosis. Putih kapur: Gumboro. Hijau berair: IB atau Kolera.",
    ],
    wing: [
      "Bulu & sayap",
      "Bulu berdiri, lesu, dan nafsu makan turun: curigai Gumboro atau infeksi berat.",
    ],
    leg: [
      "Kaki & sendi",
      "Sendi bengkak dan pincang: curigai Kolera Unggas (Fowl Cholera).",
    ],
  };

  let rotY = 0.55;
  let velocity = 0;
  let drag = null;
  let moved = 0;
  let animation = null;
  let flash = null;
  const pointer = { x: 0, y: 0 };
  const raycaster = new T.Raycaster();
  const pointerVector = new T.Vector2();
  const calloutButtons = [...stage.querySelectorAll(".callout")];
  const calloutLines = [...stage.querySelectorAll("[data-callout-line]")];
  const calloutLineByPart = new Map(
    calloutLines.map((line) => [line.dataset.calloutLine, line]),
  );

  function selectPart(part) {
    const [title, description] = info[part];
    tip.innerHTML = `<b>${title}</b><span>${description}</span>`;
    calloutButtons.forEach((button) => {
      const selected = button.dataset.part === part;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    flash = { part, time: 0 };
    animation = {
      type: part === "wing" ? "flap" : part === "leg" ? "hop" : "peck",
      time: 0,
    };
  }

  calloutButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectPart(button.dataset.part));
  });

  const calloutTargets = {
    head: (side) => head.localToWorld(new T.Vector3(0, 0, 0.42 * side)),
    comb: () => head.localToWorld(new T.Vector3(0, 0.68, 0)),
    eye: (side) => head.localToWorld(new T.Vector3(0.34, 0.12, 0.44 * side)),
    beak: () => head.localToWorld(new T.Vector3(0.82, -0.05, 0)),
    body: (side) => chick.localToWorld(new T.Vector3(0, 1.5, 0.72 * side)),
    wing: (side) => chick.localToWorld(new T.Vector3(-0.1, 1.55, 0.88 * side)),
    leg: (side) => chick.localToWorld(new T.Vector3(0.38, 0.5, 0.38 * side)),
  };

  function updateCallouts() {
    const stageRect = stage.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const offsetX = canvasRect.left - stageRect.left;
    const offsetY = canvasRect.top - stageRect.top;
    const side = Math.cos(rotY) >= 0 ? 1 : -1;

    stage
      .querySelector("#chick-callout-lines")
      .setAttribute("viewBox", `0 0 ${width} ${height}`);

    calloutButtons.forEach((button) => {
      const point = calloutTargets[button.dataset.part](side).project(camera);
      const targetX = offsetX + ((point.x + 1) / 2) * canvasRect.width;
      const targetY = offsetY + ((1 - point.y) / 2) * canvasRect.height;
      const line = calloutLineByPart.get(button.dataset.part);
      const visible =
        point.z >= -1 &&
        point.z <= 1 &&
        targetX >= 0 &&
        targetX <= width &&
        targetY >= 0 &&
        targetY <= height;
      line.style.display = visible ? "" : "none";
      if (!visible) return;

      const buttonRect = button.getBoundingClientRect();
      const centerX = buttonRect.left - stageRect.left + buttonRect.width / 2;
      const centerY = buttonRect.top - stageRect.top + buttonRect.height / 2;
      const halfWidth = buttonRect.width / 2;
      const halfHeight = buttonRect.height / 2;
      const distance = Math.max(
        Math.abs(targetX - centerX) / halfWidth,
        Math.abs(targetY - centerY) / halfHeight,
      );
      line.setAttribute("x1", String(centerX + (targetX - centerX) / distance));
      line.setAttribute("y1", String(centerY + (targetY - centerY) / distance));
      line.setAttribute("x2", String(targetX));
      line.setAttribute("y2", String(targetY));
    });
  }

  const relativePointer = (event) => {
    const rect = canvas.getBoundingClientRect();
    return [
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      ((event.clientY - rect.top) / rect.height) * 2 - 1,
    ];
  };

  canvas.addEventListener("pointerdown", (event) => {
    drag = { x: event.clientX };
    moved = 0;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    [pointer.x, pointer.y] = relativePointer(event);
    if (drag) {
      const deltaX = event.clientX - drag.x;
      drag.x = event.clientX;
      moved += Math.abs(deltaX);
      velocity = deltaX * 0.012;
      rotY += deltaX * 0.012;
    }
  });
  canvas.addEventListener("pointerup", (event) => {
    if (drag && moved < 5) pick(event);
    drag = null;
  });
  canvas.addEventListener("pointerleave", () => {
    pointer.x = 0;
    pointer.y = 0;
  });

  function pick(event) {
    const [x, y] = relativePointer(event);
    pointerVector.set(x, -y);
    raycaster.setFromCamera(pointerVector, camera);
    const hit = raycaster.intersectObjects(parts)[0];
    if (!hit) return;
    const part = hit.object.userData.part;
    selectPart(part);
  }

  const clock = new T.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (
      !document.getElementById("sec-dashboard").classList.contains("on") ||
      !stage.clientWidth
    )
      return;
    const delta = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime;
    if (!drag) {
      rotY += velocity;
      velocity *= 0.92;
    }
    chick.rotation.y = rotY + (drag ? 0 : Math.sin(time * 0.7) * 0.1);
    body.scale.y = 1 + Math.sin(time * 2) * 0.018;

    let hop = 0;
    let peck = 0;
    let flap = 0;
    if (animation) {
      animation.time += delta;
      const progress = animation.time / 0.8;
      if (progress >= 1) {
        animation = null;
      } else if (animation.type === "hop") {
        hop = Math.sin(progress * Math.PI) * 0.8;
      } else if (animation.type === "peck") {
        peck = -Math.abs(Math.sin(progress * Math.PI * 3)) * 0.65;
      } else {
        flap = Math.sin(progress * Math.PI * 7) * 0.55 * (1 - progress);
      }
    }

    chick.position.y = hop;
    head.rotation.y += (pointer.x * 0.55 - head.rotation.y) * 0.08;
    head.rotation.z = -pointer.y * 0.25 + peck + Math.sin(time * 1.6) * 0.04;
    const wingMeshes = parts.filter((part) => part.userData.part === "wing");
    wingMeshes[0].rotation.x = flap;
    wingMeshes[1].rotation.x = -flap;

    if (flash) {
      flash.time += delta;
      const intensity = Math.max(0, 1 - flash.time / 0.7);
      parts.forEach((mesh) => {
        mesh.material.emissive.setHex(
          mesh.userData.part === flash.part ? 0xffa940 : 0x000000,
        );
        mesh.material.emissiveIntensity = intensity * 0.7;
      });
      if (intensity === 0) {
        parts.forEach((mesh) => mesh.material.emissive.setHex(0x000000));
        flash = null;
      }
    }
    chick.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    updateCallouts();
    renderer.render(scene, camera);
  }

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();
  frame();
}
