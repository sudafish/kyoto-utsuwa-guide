const monthData = {
  June: {
    year: 2026,
    month: 5,
    today: 21,
    events: []
  },
  July: {
    year: 2026,
    month: 6,
    events: []
  },
  August: {
    year: 2026,
    month: 7,
    events: [
      { day: 1, endDay: 16, title: "Midsummer’s glass 夏のさなか", image: "assets/uploads/20260717_020858742_iOS.jpg?v=1785939601", detail: "midsummers-glass", color: "rgb(95, 139, 168)" },
      { day: 3, endDay: 13, title: "あわびウェア个展", image: "assets/uploads/截屏2026-08-04 22.11.47.png?v=1785941401", detail: "awabi-ware", color: "rgb(190, 178, 154)" },
      { day: 8, endDay: 23, title: "茶器展/ TEAWARE VII", image: "assets/uploads/VII_instagram_1728x.jpg.webp?v=1785938601", detail: "teaware-vii", color: "rgb(92, 156, 105)" },
      { day: 13, endDay: 31, title: "成田周平 器と本と", image: "assets/uploads/899e993edeb79ee4dbc712809ba8213d.png?v=1785942001", detail: "narita", color: "rgb(201, 174, 132)" }
    ]
  },
  September: { year: 2026, month: 8, events: [] },
  October: { year: 2026, month: 9, events: [] },
  November: { year: 2026, month: 10, events: [] },
  December: { year: 2026, month: 11, events: [] },
  January: { year: 2027, month: 0, events: [] },
  February: { year: 2027, month: 1, events: [] },
  March: { year: 2027, month: 2, events: [] },
  April: { year: 2027, month: 3, events: [] },
  May: { year: 2027, month: 4, events: [] }
};

const exhibitionDetails = {
  craftspeople: {
    title: "第二回工芸職人の会",
    image: "assets/uploads/image 4.png?v=1782049616",
    imageAlt: "第二回工芸職人の会",
    rows: [
      ["时间：", "2026年6月5日(周五) - 6月17日(周三)"],
      ["地点：", "京都陶磁器会館<br>583-1 Yugyomaecho, Higashiyama Ward, Kyoto, 605-0864<br>10:00 - 18:00　周四休息"],
      ["入馆费用：", "免费"],
      ["详情链接：", "http://kyototoujikikaikan.or.jp"]
    ]
  },
  inaba: {
    title: "稲葉カヨ个展",
    image: "assets/uploads/IMG_7333.jpg?v=1782049616",
    imageAlt: "稲葉カヨ个展",
    rows: [
      ["时间：", "2026年6月13日(周六) - 6月21日(周日)"],
      ["地点：", "Ouchi　平安神宮店<br>373-45 Horiikecho, Higashiyama Ward, Kyoto, 605-0038<br>10:30 - 16:00　周五休息"]
    ]
  },
  otani: {
    title: "大谷哲也个展",
    image: "assets/uploads/image 6.png?v=1782049616",
    imageAlt: "大谷哲也个展",
    rows: [
      ["时间：", "2026年6月18日(周四) - 7月7日(周二)"],
      ["地点：", "Kyoto yamahon<br>604-0931 Kyoto, Nakagyo Ward, Enokicho, 95-3 延寿堂南館 2階<br>11:00 - 18:30　会期中无休"],
      ["作家在廊日：", "18日(周四)"],
      ["详情链接：", "https://gallery-yamahon.com"]
    ]
  },
  narita: {
    title: "成田周平 器と本と",
    image: "assets/uploads/899e993edeb79ee4dbc712809ba8213d.png?v=1785942001",
    imageAlt: "成田周平 器と本と",
    rows: [
      ["时间：", "2026年8月13日(周四) - 8月31日(周一)"],
      ["地点：", "Community Store TO SEE<br>〒604-0005 京都府京都市中京区玉植町244<br>11:00 - 19:00　周二休息"],
      ["详情链接：", "https://www.instagram.com/narita_shuhei/"]
    ]
  },
  "teaware-vii": {
    title: "茶器展/ TEAWARE VII",
    image: "assets/uploads/VII_instagram_1728x.jpg.webp?v=1785938601",
    imageAlt: "茶器展/ TEAWARE VII",
    rows: [
      ["时间：", "2026年8月8日(周六) - 8月23日(周日)"],
      ["地点：", "essence kyoto<br>京都市左京区岡崎円勝寺町36-1 2F<br>11:00-18:00 会期中 10、13、14、17日，休息"],
      ["详情链接：", "https://essencekyoto.com"]
    ]
  },
  "midsummers-glass": {
    title: "Midsummer’s glass 夏のさなか",
    image: "assets/uploads/20260717_020858742_iOS.jpg?v=1785939601",
    imageAlt: "Midsummer’s glass 夏のさなか",
    rows: [
      ["时间：", "2026年7月24日(周五) - 8月16日(周日)"],
      ["地点：", "gallery SUGATA<br>京都市中京区室町通二条下ル蛸薬師町271-1然花抄院室町本店内<br>11:00–18:00 休息日：周一・周二<br>*8.8（周六）仅限活动预约者入场"],
      ["详情链接：", "http://seikosha-glass.com"]
    ]
  },
  "awabi-ware": {
    title: "あわびウェア个展",
    image: "assets/uploads/截屏2026-08-04 22.11.47.png?v=1785941401",
    imageAlt: "あわびウェア个展",
    rows: [
      ["时间：", "2026年8月3日(周一) - 8月13日(周日)"],
      ["地点：", "Ouchi 平安神宮店<br>京都府京都市左京区岡崎北御所町50−1<br>10:30-16:00 休息日：周五"]
    ]
  }
};

const seedMonthEvents = Object.fromEntries(
  Object.entries(monthData).map(([name, data]) => [name, JSON.parse(JSON.stringify(data.events))])
);
const seedExhibitionDetails = JSON.parse(JSON.stringify(exhibitionDetails));
const monthImageVersion = "1787352001";

const views = {
  home: document.querySelector("#homeView"),
  detail: document.querySelector("#detailView"),
  contact: document.querySelector("#contactView"),
  shops: document.querySelector("#shopsView")
};

const shops = [
  {
    name: "essence kyoto",
    image: "assets/uploads/image 7.png?v=1782058755",
    address: "〒606-8344 Kyoto, Sakyo Ward, Okazaki Enshojicho, 36-1 2f",
    hours: "11:00 - 18:00",
    link: "https://essencekyoto.com",
    intro: "这里有器物、生活杂货与茶。<br>作家亲手创作出的美丽之物，以及能够感受到日本细腻风味的单一产地茶。<br>一家为日常生活而存在的画廊式商店。"
  },
  {
    name: "monogara",
    image: "assets/uploads/image 14.png?v=1782058755",
    address: "〒606-8344 京都府京都市左京区岡崎円勝寺町140ポルト・ド・岡崎106",
    hours: "10:00 - 17:30　定休日：周一",
    link: "https://monogara.jp",
    intro: ""
  },
  {
    name: "KANEGAE",
    image: "assets/uploads/gallery-img.jpg?v=1782058755",
    address: "〒603-8215 Kyoto, Kita Ward, Murasakino Shimomonzencyo, 4 3 古美術鐘ケ江",
    hours: "10:00 - 17:30",
    link: "https://www.kanegae-art.com",
    intro: ""
  },
  {
    name: "Ouchi　岡崎本店",
    image: "assets/uploads/image 12.png?v=1782058755",
    address: "〒606-8336 京都府京都市左京区岡崎北御所町50-1",
    hours: "10:30 - 16:00　定休日：周五",
    link: "",
    intro: ""
  },
  {
    name: "Ouchi　平安神宮店",
    image: "assets/uploads/image 10.png?v=1782058755",
    address: "〒605-0038 京都府京都市東山区堀池町373-45",
    hours: "10:30 - 16:00　定休日：周五",
    link: "",
    intro: ""
  },
  {
    name: "YUGEN",
    image: "assets/uploads/image 13.png?v=1782058755",
    address: "〒604-0865, 146 Kameyacho, Nakagyo Ward, Kyoto",
    hours: "11:00 - 18:00　定休日：周四",
    link: "https://www.yugen-kyoto.com",
    intro: ""
  },
  {
    name: "うつわhaku",
    image: "assets/uploads/image 9.png?v=1782058755",
    address: "〒602-0815 京都府京都市上京区上塔之段町469",
    hours: "周三、六、日：12:00 - 17:00",
    link: "https://utsuwahaku.mystrikingly.com",
    intro: ""
  },
  {
    name: "gallery 森ノ魚",
    image: "assets/uploads/02301_pn0001796_01.jpg?v=1782058755",
    address: "〒11-5 603-8223, Murasakino Higashifujinomoricho, Kita Ward, Kyoto",
    hours: "11:30 - 17:30　定休日：周二、周四",
    link: "",
    intro: ""
  }
];

let activeShop = 0;
let homeIntroTimers = [];
let guideUpdatedAt = "";
let activeDetailId = "";
let isDetailClosing = false;

function renderMonth(target, config) {
  if (!target || !config) return;
  const start = new Date(config.year, config.month, 1);
  const end = new Date(config.year, config.month + 1, 0);
  const today = new Date();
  const cursor = new Date(start);
  cursor.setDate(start.getDate() - start.getDay());
  const gridStart = new Date(cursor);
  const weekCount = Math.ceil((start.getDay() + end.getDate()) / 7);
  const cellCount = weekCount * 7;
  const cells = [];
  const contentRows = monthContentRows(config, gridStart, weekCount);
  const rowTemplate = monthRowTemplate(contentRows, weekCount);
  const expandedCalendarHeight = monthExpandedCalendarHeight(contentRows.size, weekCount);

  target.style.setProperty("--week-count", weekCount);
  target.style.setProperty("--row-template", rowTemplate);
  target.style.setProperty("--calendar-expanded-height", `${expandedCalendarHeight}px`);
  target.closest(".month-section")?.style.setProperty("--expanded-month-height", `calc(${expandedCalendarHeight}px + clamp(104px, 14.25vh, 140px))`);

  while (cells.length < cellCount) {
    const day = new Date(cursor);
    const dayNumber = day.getDate();
    const inMonth = day.getMonth() === config.month;
    const event = inMonth ? config.events.find((item) => item.day === dayNumber) : null;
    const isToday = inMonth
      && today.getFullYear() === config.year
      && today.getMonth() === config.month
      && today.getDate() === dayNumber;
    cells.push(renderCell(dayNumber, inMonth, event, isToday, config));
    cursor.setDate(cursor.getDate() + 1);
  }

  target.innerHTML = cells.join("") + renderDurationLayer(config, gridStart);
}

function monthContentRows(config, gridStart, weekCount) {
  const contentRows = new Set();
  config.events.forEach((event) => {
    if (!event?.title && !event?.image) return;
    const eventDate = new Date(config.year, config.month, event.day);
    const offset = Math.round((eventDate - gridStart) / 86400000);
    const row = Math.floor(offset / 7) + 1;
    if (row >= 1 && row <= weekCount) contentRows.add(row);
  });
  return contentRows;
}

function monthRowTemplate(contentRows, weekCount) {
  return Array.from({ length: weekCount }, (_, index) => (
    contentRows.has(index + 1) ? "1.85fr" : "0.45fr"
  )).join(" ");
}

function monthExpandedCalendarHeight(contentRowCount, weekCount) {
  const emptyRowCount = Math.max(0, weekCount - contentRowCount);
  return (contentRowCount * 178) + (emptyRowCount * 44) + 58;
}

function renderDurationLayer(config, gridStart) {
  const bars = config.events.flatMap((event) => {
    if (!event.endDay) return [];
    return durationSegments(config, gridStart, event).filter((segment) => !segment.first).map((segment) => `
      <span
        class="duration-bar"
        data-detail="${event.detail}"
        style="--bar-color: ${event.color}; --row: ${segment.row}; --start: ${segment.start}; --end: ${segment.end};"
      ></span>
    `);
  }).join("");

  return bars;
}

function durationSegments(config, gridStart, event) {
  const rangeStart = new Date(config.year, config.month, event.day);
  const rangeEnd = new Date(config.year, config.month, event.endDay);
  const gridEnd = new Date(gridStart);
  const weekCount = Math.ceil((new Date(config.year, config.month, 1).getDay() + new Date(config.year, config.month + 1, 0).getDate()) / 7);
  gridEnd.setDate(gridStart.getDate() + (weekCount * 7) - 1);
  const start = rangeStart < gridStart ? gridStart : rangeStart;
  const end = rangeEnd > gridEnd ? gridEnd : rangeEnd;
  const startOffset = Math.round((start - gridStart) / 86400000);
  const endOffset = Math.round((end - gridStart) / 86400000);
  const segments = [];

  let cursor = startOffset;
  while (cursor <= endOffset) {
    const row = Math.floor(cursor / 7) + 1;
    const rowEnd = Math.min(row * 7 - 1, endOffset);
    segments.push({
      row,
      start: (cursor % 7) + 1,
      end: (rowEnd % 7) + 2,
      first: cursor === startOffset
    });
    cursor = rowEnd + 1;
  }

  return segments;
}

function renderCell(day, inMonth, event, isToday, config) {
  const firstSpan = event
    ? Math.min(event.endDay || event.day, day + (6 - new Date(config.year, config.month, day).getDay())) - day + 1
    : 1;
  const imageMarkup = event?.image
    ? `<span class="event-image-frame" style="--event-image: url('${event.image}')"><img src="${event.image}" alt="${event.title}"></span>`
    : "";
  const eventMarkup = event ? `
    <button class="design-event ${event.image ? "" : "no-event-image"}" data-view="detail" data-detail="${event.detail || ""}" style="--event-color: ${event.color || "rgb(242, 199, 203)"}; --title-days: ${firstSpan};" type="button">
      <strong>${event.title}</strong>
      ${imageMarkup}
    </button>
  ` : "";

  return `
    <article class="design-day ${inMonth ? "" : "outside"} ${isToday ? "today" : ""}">
      <span>${day}</span>
      ${eventMarkup}
    </article>
  `;
}

function syncDurationTitleBars() {
  document.querySelectorAll(".calendar-board").forEach((board) => {
    const rect = board.getBoundingClientRect();
    const style = getComputedStyle(board);
    const innerWidth = rect.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const cellWidth = innerWidth / 7;
    board.querySelectorAll(".design-event").forEach((event) => {
      const days = Number(event.style.getPropertyValue("--title-days")) || 1;
      event.style.setProperty("--title-bar-width", `${cellWidth * days}px`);
    });
    const days = Array.from(board.querySelectorAll(".design-day"));
    board.querySelectorAll(".duration-bar").forEach((bar) => {
      const row = Number(bar.style.getPropertyValue("--row"));
      const start = Number(bar.style.getPropertyValue("--start"));
      const end = Number(bar.style.getPropertyValue("--end"));
      const startDay = days[(row - 1) * 7 + (start - 1)];
      const endDay = days[(row - 1) * 7 + (end - 2)];
      if (!startDay || !endDay) return;

      const startRect = startDay.getBoundingClientRect();
      const endRect = endDay.getBoundingClientRect();
      const numberRect = startDay.querySelector(":scope > span").getBoundingClientRect();
      const eventGap = Math.min(Math.max(window.innerHeight * 0.012, 5), 12);

      bar.style.setProperty("--bar-left", `${startRect.left - rect.left}px`);
      bar.style.setProperty("--bar-top", `${numberRect.bottom - rect.top + eventGap}px`);
      bar.style.setProperty("--bar-width", `${endRect.right - startRect.left}px`);
    });
  });
}

function renderDetail(id) {
  const detail = exhibitionDetails[id] || exhibitionDetails.narita;
  const card = views.detail.querySelector(".detail-card");
  const rows = detail.rows.map(([label, value]) => `
    <p class="detail-row"><span>${label}</span><span>${formatDetailValue(label, value)}</span></p>
  `).join("");
  const imageMarkup = detail.image
    ? `<img src="${detail.image}" alt="${detail.imageAlt}">`
    : "";

  card.classList.toggle("no-detail-image", !detail.image);
  card.innerHTML = `
    ${imageMarkup}
    <div class="detail-copy">
      <h1>【${detail.title}】</h1>
      ${rows}
    </div>
  `;
  syncDetailCopyWidth();
  card.querySelector("img")?.addEventListener("load", syncDetailCopyWidth, { once: true });
}

function formatDetailValue(label, value) {
  if (label === "详情链接：" && /^https?:\/\//.test(value)) {
    return `<a href="${value}" target="_blank" rel="noopener noreferrer">${value}</a>`;
  }
  return value;
}

function syncDetailCopyWidth() {
  const card = views.detail.querySelector(".detail-card");
  if (!card || card.classList.contains("no-detail-image")) {
    card?.style.removeProperty("--detail-copy-width");
    return;
  }

  const image = card.querySelector("img");
  if (!image) return;
  const cardRect = card.getBoundingClientRect();
  const imageRect = image.getBoundingClientRect();
  const imageWidth = imageRect.width;
  const imageLeft = Math.max(0, imageRect.left - cardRect.left);
  const width = Math.max(imageWidth, cardRect.width - imageLeft);
  if (width > 0) {
    card.style.setProperty("--detail-copy-left", `${Math.round(imageLeft)}px`);
    card.style.setProperty("--detail-copy-width", `${Math.round(width)}px`);
  }
}

async function loadGuideData() {
  try {
    const embeddedGuide = document.querySelector("#guide-data");
    const guide = embeddedGuide
      ? JSON.parse(embeddedGuide.textContent || "{}")
      : await fetchGuideData();
    const nextUpdatedAt = guide.meta?.updatedAt || "";
    if (guideUpdatedAt && nextUpdatedAt === guideUpdatedAt) return false;
    guideUpdatedAt = nextUpdatedAt;
    mergeGuideExhibitions(guide.exhibitions || []);
    return true;
  } catch (error) {
    console.warn("Guide data unavailable:", error);
    return false;
  }
}

async function fetchGuideData() {
  const response = await fetch(`data/guide.json?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

function mergeGuideExhibitions(items) {
  resetGuideState();
  items.forEach((item) => {
    const image = item.localImage || item.imageUrl;
    const hasOfficialImage = hasUsableOfficialImage(item);
    if (!hasCompleteExhibitionInfo(item, hasOfficialImage)) return;

    const start = parseLocalDate(item.startDate);
    const end = parseLocalDate(item.endDate || item.startDate);
    if (!start || !end) return;
    if (end < currentMonthStart()) return;

    const months = monthsForRange(start, end).filter((month) => {
      const monthEnd = new Date(month.year, month.month + 1, 0);
      return monthEnd >= currentMonthStart();
    });
    if (!months.length) return;

    const detailId = item.id || `remote-${start.toISOString().slice(0, 10)}`;
    const color = colorForGuideItem(item);

    exhibitionDetails[detailId] = {
      title: item.title,
      image: hasOfficialImage ? image : "",
      imageAlt: item.title,
      rows: buildDetailRows(item)
    };

    months.forEach((month) => {
      const monthStart = new Date(month.year, month.month, 1);
      const monthEnd = new Date(month.year, month.month + 1, 0);
      const eventStart = start > monthStart ? start : monthStart;
      const eventEnd = end < monthEnd ? end : monthEnd;
      const remoteEvent = {
        day: eventStart.getDate(),
        endDay: eventEnd.getDate(),
        title: item.title,
        image: hasOfficialImage ? image : "",
        detail: detailId,
        color
      };

      const duplicateIndex = month.events.findIndex((event) => isSameExhibition(event, remoteEvent));
      if (duplicateIndex >= 0) {
        month.events[duplicateIndex] = { ...month.events[duplicateIndex], ...remoteEvent };
      } else {
        month.events.push(remoteEvent);
      }
    });
  });

  Object.values(monthData).forEach((month) => {
    month.events.sort((a, b) => a.day - b.day);
  });
}

function hasCompleteExhibitionInfo(item, hasOfficialImage = hasUsableOfficialImage(item)) {
  const image = item?.localImage || item?.imageUrl;
  return Boolean(
    item?.title
    && item.startDate
    && item.endDate
    && item.venue
    && item.address
    && item.hours
    && item.sourceUrl
    && hasOfficialImage
    && image
  );
}

function hasUsableOfficialImage(item) {
  const image = item?.localImage || item?.imageUrl || "";
  return Boolean(
    (item?.localImage || ["official", "official-remote"].includes(item?.imageStatus))
    && image
    && !/\/logo\.(png|jpe?g|webp|gif|svg)(?:[?#].*)?$/i.test(image)
  );
}

function colorForGuideItem(item) {
  if (isRgbColor(item?.posterColor)) return item.posterColor;
  if (isRgbColor(item?.color)) return item.color;
  return moodColorFromText(`${item?.imageUrl || ""}|${item?.title || ""}|${item?.venue || ""}`);
}

function isRgbColor(value) {
  return /^rgb\(\d{1,3},\s*\d{1,3},\s*\d{1,3}\)$/i.test(String(value || ""));
}

function moodColorFromText(value) {
  let hash = 0;
  String(value || "kyoto-utsuwa").split("").forEach((char) => {
    hash = ((hash << 5) - hash + char.charCodeAt(0)) | 0;
  });
  const hue = Math.abs(hash) % 360;
  const saturation = 24 + (Math.abs(hash >> 8) % 18);
  const lightness = 64 + (Math.abs(hash >> 16) % 12);
  return hslToRgbString(hue, saturation, lightness);
}

function hslToRgbString(hue, saturation, lightness) {
  const s = saturation / 100;
  const l = lightness / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((hue / 60) % 2 - 1));
  const m = l - c / 2;
  const [r, g, b] = hue < 60 ? [c, x, 0]
    : hue < 120 ? [x, c, 0]
      : hue < 180 ? [0, c, x]
        : hue < 240 ? [0, x, c]
          : hue < 300 ? [x, 0, c]
            : [c, 0, x];
  return `rgb(${Math.round((r + m) * 255)}, ${Math.round((g + m) * 255)}, ${Math.round((b + m) * 255)})`;
}

function resetGuideState() {
  Object.entries(monthData).forEach(([name, data]) => {
    data.events = JSON.parse(JSON.stringify(seedMonthEvents[name] || []));
  });

  Object.keys(exhibitionDetails).forEach((key) => {
    delete exhibitionDetails[key];
  });
  Object.assign(exhibitionDetails, JSON.parse(JSON.stringify(seedExhibitionDetails)));
}

function buildDetailRows(item) {
  const rows = [
    ["时间：", escapeHtml(formatDisplayRange(item.startDate, item.endDate))],
    ["地点：", formatLocationLine(item)]
  ];
  if (item.artistAttendance) rows.push(["作家在廊予定日：", escapeHtml(formatAttendance(item.artistAttendance))]);
  if (item.sourceUrl) rows.push(["详情链接：", escapeHtml(item.sourceUrl)]);
  return rows;
}

function monthsForRange(start, end) {
  return Object.values(monthData).filter((month) => {
    const monthStart = new Date(month.year, month.month, 1);
    const monthEnd = new Date(month.year, month.month + 1, 0);
    return start <= monthEnd && end >= monthStart;
  });
}

function currentMonthStart() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

function parseLocalDate(value) {
  const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function isSameExhibition(a, b) {
  const titleA = normalizeTitle(a.title);
  const titleB = normalizeTitle(b.title);
  return a.day === b.day && (
    titleA === titleB
    || titleA.includes(titleB.slice(0, 5))
    || titleB.includes(titleA.slice(0, 5))
  );
}

function normalizeTitle(value) {
  return String(value || "")
    .replace(/[個个]/g, "个")
    .replace(/\s+/g, "")
    .toLowerCase();
}

function formatDisplayRange(startDate, endDate) {
  const start = parseLocalDate(startDate);
  const end = parseLocalDate(endDate || startDate);
  if (!start) return startDate || "";
  if (!end || endDate === startDate) return formatFullDate(start);
  const sameYear = start.getFullYear() === end.getFullYear();
  const endText = sameYear ? formatMonthDay(end) : formatFullDate(end);
  return `${formatFullDate(start)} - ${endText}`;
}

function formatLocationLine(item) {
  return [
    escapeHtml(item.venue || "京都"),
    item.address ? escapeHtml(item.address) : "",
    item.hours ? escapeHtml(formatJapaneseWeekday(item.hours)) : ""
  ].filter(Boolean).join("<br>");
}

function formatFullDate(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日(${weekdayName(date)})`;
}

function formatMonthDay(date) {
  return `${date.getMonth() + 1}月${date.getDate()}日(${weekdayName(date)})`;
}

function weekdayName(date) {
  return ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][date.getDay()];
}

function formatAttendance(value) {
  return formatJapaneseWeekday(value);
}

function formatJapaneseWeekday(value) {
  return String(value || "")
    .replace(/\(日\)/g, "(周日)")
    .replace(/\(月\)/g, "(周一)")
    .replace(/\(火\)/g, "(周二)")
    .replace(/\(水\)/g, "(周三)")
    .replace(/\(木\)/g, "(周四)")
    .replace(/\(金\)/g, "(周五)")
    .replace(/\(土\)/g, "(周六)");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function syncHomeBlurBackdrop(view) {
  const layer = view.querySelector(".blur-layer");
  if (!layer) return;

  const clone = views.home.cloneNode(true);
  clone.removeAttribute("id");
  clone.classList.remove("is-active", "home-entering", "home-images-ready", "home-text-ready");
  clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  clone.querySelectorAll("button, a").forEach((node) => {
    node.setAttribute("tabindex", "-1");
    node.setAttribute("aria-hidden", "true");
  });

  layer.innerHTML = "";
  const wrapper = document.createElement("div");
  wrapper.className = "home-blur-clone";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.appendChild(clone);
  layer.appendChild(wrapper);
}

function showView(name) {
  const next = views[name] ? name : "home";
  if (next === "detail" || next === "contact") {
    syncHomeBlurBackdrop(views[next]);
  }
  if (next !== "detail") {
    views.detail.classList.remove("is-transitioning", "text-ready");
  }
  if (next !== "shops") {
    views.shops.classList.remove("shop-entered", "shop-text-ready");
  }
  Object.entries(views).forEach(([key, node]) => {
    node.classList.toggle("is-active", key === next);
  });
  document.body.dataset.view = next;
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const linkView = link.dataset.view;
    const isActive = (next === "home" || next === "detail") ? linkView === "home" : linkView === next;
    link.classList.toggle("is-active", isActive);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (next === "home") {
    triggerHomeIntro();
  }
  if (next === "shops") {
    views.shops.classList.remove("shop-entered", "shop-text-ready");
    window.requestAnimationFrame(() => {
      views.shops.classList.add("shop-entered");
      window.setTimeout(() => {
        views.shops.classList.add("shop-text-ready");
      }, 260);
    });
  }
}

function navigateToView(name) {
  if (name === "home" && document.body.dataset.view === "detail") {
    closeDetailWithMotion();
    return;
  }
  showView(name);
}

function triggerHomeIntro() {
  homeIntroTimers.forEach((timer) => window.clearTimeout(timer));
  homeIntroTimers = [];

  views.home.classList.remove("home-entering", "home-images-ready", "home-text-ready");
  void views.home.offsetWidth;
  views.home.classList.add("home-entering");

  homeIntroTimers.push(window.setTimeout(() => {
    views.home.classList.add("home-images-ready");
  }, 60));

  homeIntroTimers.push(window.setTimeout(() => {
    views.home.classList.add("home-text-ready");
  }, 300));

  homeIntroTimers.push(window.setTimeout(() => {
    views.home.classList.remove("home-entering", "home-images-ready", "home-text-ready");
  }, 1280));
}

function rectToStyle(rect) {
  return {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`
  };
}

function applyRect(node, rect) {
  Object.assign(node.style, rectToStyle(rect));
}

async function openDetailWithMotion(trigger) {
  const thumb = trigger.querySelector("img");
  const detailId = trigger.dataset.detail;
  const detail = exhibitionDetails[detailId] || exhibitionDetails.narita;
  activeDetailId = detailId;

  if (!thumb || !detail.image) {
    renderDetail(detailId);
    syncDetailCopyWidth();
    views.detail.classList.remove("is-transitioning");
    views.detail.classList.add("text-ready");
    showView("detail");
    return;
  }

  const preload = new Image();
  preload.decoding = "sync";
  preload.src = detail.image;
  await preload.decode().catch(() => {});

  const from = thumb.getBoundingClientRect();
  renderDetail(detailId);

  views.detail.classList.add("is-transitioning");
  views.detail.classList.remove("text-ready");
  showView("detail");

  window.requestAnimationFrame(() => {
    const targetImage = views.detail.querySelector(".detail-card img");
    targetImage.decoding = "sync";
    const to = targetImage.getBoundingClientRect();
    const flight = document.createElement("div");
    flight.className = "detail-flight";
    flight.style.backgroundImage = `url("${thumb.currentSrc || thumb.src}")`;
    applyRect(flight, from);
    document.body.appendChild(flight);
    flight.getBoundingClientRect();

    window.requestAnimationFrame(() => {
      const dx = to.left - from.left;
      const dy = to.top - from.top;
      const sx = to.width / from.width;
      const sy = to.height / from.height;
      flight.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
    });

    window.setTimeout(() => {
      views.detail.classList.remove("is-transitioning");
      views.detail.classList.add("text-ready");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          flight.style.opacity = "0";
          syncDetailCopyWidth();
        });
      });
    }, 820);

    window.setTimeout(() => {
      flight.remove();
    }, 1040);
  });
}

function closeDetailWithMotion() {
  if (isDetailClosing) return;

  const sourceImage = views.detail.querySelector(".detail-card img");
  const targetButton = activeDetailId
    ? document.querySelector(`.design-event[data-detail="${CSS.escape(activeDetailId)}"]`)
    : null;
  const targetImage = targetButton?.querySelector("img");

  if (!sourceImage || !targetImage) {
    activeDetailId = "";
    showView("home");
    return;
  }

  isDetailClosing = true;
  homeIntroTimers.forEach((timer) => window.clearTimeout(timer));
  homeIntroTimers = [];
  views.home.classList.remove("home-entering", "home-images-ready", "home-text-ready");

  const from = sourceImage.getBoundingClientRect();
  showView("home");
  views.home.classList.remove("home-entering", "home-images-ready", "home-text-ready");

  window.requestAnimationFrame(() => {
    const to = targetImage.getBoundingClientRect();
    const flight = document.createElement("div");
    flight.className = "detail-flight detail-flight-return";
    flight.style.backgroundImage = `url("${sourceImage.currentSrc || sourceImage.src}")`;
    applyRect(flight, from);
    document.body.appendChild(flight);
    flight.getBoundingClientRect();

    window.requestAnimationFrame(() => {
      const dx = to.left - from.left;
      const dy = to.top - from.top;
      const sx = to.width / from.width;
      const sy = to.height / from.height;
      flight.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      flight.style.opacity = "0.98";
    });

    window.setTimeout(() => {
      flight.style.opacity = "0";
      targetImage.style.opacity = "";
    }, 760);

    window.setTimeout(() => {
      flight.remove();
      activeDetailId = "";
      isDetailClosing = false;
    }, 1020);
  });
}

function wrapIndex(index) {
  return (index + shops.length) % shops.length;
}

function slotFor(index) {
  const raw = index - activeShop;
  const half = Math.floor(shops.length / 2);
  if (raw > half) return raw - shops.length;
  if (raw < -half) return raw + shops.length;
  return raw;
}

function renderShops() {
  const track = document.querySelector("#shopTrack");
  const info = document.querySelector("#shopInfo");

  if (!track.children.length) {
    track.innerHTML = shops.map((shop, index) => `
      <button class="shop-slide" data-shop-index="${index}" data-slot="hidden" type="button" aria-label="${shop.name}">
        <img src="${shop.image}" alt="${shop.name}">
      </button>
    `).join("");
  }

  Array.from(track.children).forEach((slide) => {
    const index = Number(slide.dataset.shopIndex);
    const slot = slotFor(index);
    if (slot >= -2 && slot <= 2) {
      slide.dataset.slot = String(slot);
    } else {
      slide.dataset.slot = slot < -2 ? "hidden-left" : "hidden-right";
    }
  });

  const active = shops[activeShop];
  info.innerHTML = `
    <strong>${active.name}</strong>
    <span>${active.address}<br>${active.hours}${active.link ? `<br>${active.link}` : ""}</span>
    ${active.intro ? `<p>${active.intro}</p>` : ""}
  `;
}

function renderAllMonths() {
  syncMonthSections();
  Object.entries(monthData).forEach(([name, data]) => {
    renderMonth(document.querySelector(`#${calendarIdForMonth(name)}`), data);
  });
}

function calendarIdForMonth(name) {
  return `${name.toLowerCase()}Calendar`;
}

function syncMonthSections() {
  const ordered = orderedMonthNames(new Date());
  ordered.forEach((name, index) => {
    const section = views.home.querySelector(`[data-month="${name}"]`);
    if (!section) return;
    views.home.appendChild(section);
    const isExpanded = index === 0;
    section.classList.toggle("expanded", isExpanded);
    section.classList.toggle("collapsed-month", !isExpanded);
    section.classList.toggle("muted-month", !isExpanded);
    section.classList.toggle("alt-month", !isExpanded && index % 2 === 0);
  });

  const activeMonth = ordered[0];
  const logo = document.querySelector(".month-logo");
  const logoImage = logo?.querySelector("img");
  if (logo && logoImage && activeMonth) {
    logo.setAttribute("aria-label", activeMonth);
    logoImage.src = `assets/uploads/${activeMonth}.png?v=${monthImageVersion}`;
    logoImage.alt = activeMonth;
  }
}

function orderedMonthNames(reference) {
  const months = Object.entries(monthData)
    .map(([name, data]) => ({ name, date: new Date(data.year, data.month, 1) }))
    .sort((a, b) => a.date - b.date);
  const referenceMonth = new Date(reference.getFullYear(), reference.getMonth(), 1);
  let startIndex = months.findIndex((item) => item.date.getTime() === referenceMonth.getTime());
  if (startIndex < 0) startIndex = months.findIndex((item) => item.date > referenceMonth);
  if (startIndex < 0) startIndex = 0;
  return [...months.slice(startIndex), ...months.slice(0, startIndex)].map((item) => item.name);
}

function bindExhibitionEvents() {
  document.querySelectorAll(".design-event").forEach((item) => {
    const detail = item.dataset.detail;
    item.addEventListener("mouseenter", () => {
      document.querySelectorAll(".duration-bar").forEach((bar) => {
        bar.classList.toggle("is-active", bar.dataset.detail === detail);
      });
    });
    item.addEventListener("mouseleave", () => {
      document.querySelectorAll(".duration-bar.is-active").forEach((bar) => {
        bar.classList.remove("is-active");
      });
    });
  });
}

function bindMonthExpansionEvents() {
  document.querySelectorAll(".collapsed-month").forEach((section) => {
    if (section.dataset.monthExpansionBound === "true") return;
    section.dataset.monthExpansionBound = "true";

    const syncDuringExpansion = () => {
      window.requestAnimationFrame(syncDurationTitleBars);
      window.setTimeout(syncDurationTitleBars, 120);
      window.setTimeout(syncDurationTitleBars, 380);
    };

    section.addEventListener("mouseenter", syncDuringExpansion);
    section.addEventListener("transitionend", (event) => {
      if (event.propertyName === "height") syncDurationTitleBars();
    });
  });
}

function applyImageMoodColors() {
  document.querySelectorAll(".design-event img").forEach((image) => {
    const paint = () => {
      const color = extractImageMoodColor(image);
      if (!color) return;

      const event = image.closest(".design-event");
      const detail = event?.dataset.detail;
      if (!event || !detail) return;

      event.style.setProperty("--event-color", color);
      document.querySelectorAll(`.duration-bar[data-detail="${CSS.escape(detail)}"]`).forEach((bar) => {
        bar.style.setProperty("--bar-color", color);
      });

      const model = findEventByDetail(detail);
      if (model) model.color = color;
    };

    if (image.complete && image.naturalWidth) {
      paint();
    } else {
      image.addEventListener("load", paint, { once: true });
    }
  });
}

function extractImageMoodColor(image) {
  try {
    const canvas = document.createElement("canvas");
    const size = 48;
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return "";
    context.drawImage(image, 0, 0, size, size);
    const pixels = context.getImageData(0, 0, size, size).data;
    let red = 0;
    let green = 0;
    let blue = 0;
    let total = 0;

    for (let index = 0; index < pixels.length; index += 4) {
      const alpha = pixels[index + 3];
      if (alpha < 128) continue;
      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const lightness = (max + min) / 2;
      const saturation = max === 0 ? 0 : (max - min) / max;
      if (lightness < 18 || lightness > 242) continue;
      const weight = 0.35 + saturation + Math.abs(lightness - 128) / 420;
      red += r * weight;
      green += g * weight;
      blue += b * weight;
      total += weight;
    }

    if (!total) return "";
    return softenColor(red / total, green / total, blue / total);
  } catch {
    return "";
  }
}

function softenColor(red, green, blue) {
  const mix = 0.82;
  const base = 232;
  const r = Math.round(red * mix + base * (1 - mix));
  const g = Math.round(green * mix + base * (1 - mix));
  const b = Math.round(blue * mix + base * (1 - mix));
  return `rgb(${r}, ${g}, ${b})`;
}

function findEventByDetail(detail) {
  for (const month of Object.values(monthData)) {
    const event = month.events.find((item) => item.detail === detail);
    if (event) return event;
  }
  return null;
}

await loadGuideData();
renderAllMonths();
renderShops();
showView("home");
syncDurationTitleBars();
bindExhibitionEvents();
bindMonthExpansionEvents();
applyImageMoodColors();
window.addEventListener("resize", syncDurationTitleBars);
window.addEventListener("resize", syncDetailCopyWidth);

window.setInterval(async () => {
  const changed = await loadGuideData();
  if (!changed) return;
  renderAllMonths();
  bindExhibitionEvents();
  bindMonthExpansionEvents();
  applyImageMoodColors();
  syncDurationTitleBars();
  if (document.body.dataset.view === "detail") syncHomeBlurBackdrop(views.detail);
  if (document.body.dataset.view === "contact") syncHomeBlurBackdrop(views.contact);
}, 5 * 60 * 1000);

document.querySelectorAll("[data-view]").forEach((item) => {
  item.addEventListener("click", (event) => {
    const target = item.dataset.view;
    if (!target) return;
    event.preventDefault();
    if (target === "detail" && item.dataset.detail) {
      openDetailWithMotion(item);
      return;
    }
    navigateToView(target);
  });
});

document.querySelector("#shopTrack").addEventListener("click", (event) => {
  const slide = event.target.closest(".shop-slide");
  if (!slide) return;
  const next = Number(slide.dataset.shopIndex);
  if (!Number.isNaN(next) && next !== activeShop) {
    activeShop = wrapIndex(next);
    renderShops();
  }
});

window.setInterval(() => {
  if (document.body.dataset.view !== "shops") return;
  activeShop = wrapIndex(activeShop + 1);
  renderShops();
}, 4200);

Object.entries(views).forEach(([name, node]) => {
  if (name === "home") return;
  node.addEventListener("click", (event) => {
    const interactive = event.target.closest(".detail-card, .contact-copy, .shop-carousel, a, button");
    if (interactive) return;
    closeDetailWithMotion();
  });
});
