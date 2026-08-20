import { mkdir, readFile, writeFile } from "node:fs/promises";
import { extname } from "node:path";

const guidePath = new URL("../data/guide.json", import.meta.url);
const sourcesPath = new URL("../data/sources.json", import.meta.url);
const remoteAssetsDir = new URL("../assets/remote/", import.meta.url);

const guide = JSON.parse(await readFile(guidePath, "utf8"));
const sourceConfig = JSON.parse(await readFile(sourcesPath, "utf8"));
const fetchedAt = new Date();

await mkdir(remoteAssetsDir, { recursive: true });

const scraped = [];
const snippets = [];
const sourceFetchResults = [];

for (const source of sourceConfig.sources) {
  try {
    const html = await fetchText(source.url);
    const sourceItems = extractBySource(source, html);
    scraped.push(...sourceItems);
    sourceFetchResults.push({ name: source.name, ok: true });
    snippets.push({
      name: source.name,
      url: source.url,
      focus: source.focus,
      text: stripHtml(html).slice(0, 6000),
      images: extractOfficialImageHints(html, source.url).slice(0, 20)
    });
    console.log(`Fetched ${source.name}: ${sourceItems.length} exhibition(s)`);
  } catch (error) {
    sourceFetchResults.push({ name: source.name, ok: false, error: error.message });
    snippets.push({
      name: source.name,
      url: source.url,
      focus: source.focus,
      error: error.message
    });
    console.log(`Skipped ${source.name}: ${error.message}`);
  }
}

const aiItems = await summarizeWithOpenAI(snippets).catch((error) => ({
  error: error.message,
  exhibitions: []
}));

const aiExhibitions = (aiItems.exhibitions || []).map(normalizeAiItem).filter(Boolean);
const nextExhibitions = dedupeExhibitions([...scraped, ...aiExhibitions].filter(hasCompleteExhibitionInfo));

for (const item of nextExhibitions) {
  if (!item.imageUrl || !hasOfficialImageStatus(item)) continue;
  item.localImage = await downloadOfficialImage(item).catch((error) => {
    item.imageDownloadError = error.message;
    return "";
  });
}

const existingEditorialItems = (guide.exhibitions || []).filter((item) => {
  if (item.id?.startsWith("seed-")) return false;
  if (item.sourceName === "AI update pipeline") return false;
  return item.confidence === "editorial";
});

const succeededSources = new Set(
  sourceFetchResults.filter((result) => result.ok).map((result) => result.name)
);
const failedSources = new Set(
  sourceFetchResults.filter((result) => !result.ok).map((result) => result.name)
);
const preservedFailedSourceItems = (guide.exhibitions || []).filter((item) => {
  if (item.confidence !== "source-confirmed") return false;
  return failedSources.has(item.sourceName);
});

const exhibitions = succeededSources.size === 0
  ? (guide.exhibitions || [])
  : nextExhibitions.length > 0
    ? dedupeExhibitions([...nextExhibitions, ...preservedFailedSourceItems])
    : (guide.exhibitions || []);

guide.exhibitions = dedupeExhibitions([...exhibitions, ...existingEditorialItems])
  .sort((a, b) => (a.startDate || "").localeCompare(b.startDate || ""));

guide.meta.updatedAt = fetchedAt.toISOString();
guide.meta.updateMode = process.env.OPENAI_API_KEY
  ? "official-source-scrape-plus-ai"
  : "official-source-scrape";
guide.meta.notice = process.env.OPENAI_API_KEY
  ? "展讯已从官方网页抓取，并使用AI辅助补全结构；发布前建议人工复核日期、闭馆日与预约要求。"
  : "展讯已从官方网页抓取；未设置 OPENAI_API_KEY，因此只使用规则抽取，发布前建议人工复核。";
if (succeededSources.size === 0) {
  guide.meta.notice = "本次官方源抓取全部失败，已保留现有展讯数据；请在网络恢复后重试。";
}

await writeFile(guidePath, `${JSON.stringify(guide, null, 2)}\n`, "utf8");
console.log(`Updated ${guidePath.pathname}`);
if (aiItems.error) console.log(`AI structuring skipped: ${aiItems.error}`);

function extractBySource(source, html) {
  if (source.name === "essence kyoto") return extractEssence(source, html);
  if (source.name === "京都陶磁器会館") return extractKyotoToujiki(source, html);
  return [];
}

function extractEssence(source, html) {
  const blocks = html.split(/<div id="shopify-section-/i);
  const items = [];

  for (const block of blocks) {
    const rawTitle = textFromHtml(matchFirst(block, /<h2[^>]*>([\s\S]*?)<\/h2>/i));
    if (!/(個展|exhibition)/i.test(rawTitle)) continue;
    if (!/(個展|solo exhibition)/i.test(rawTitle)) continue;

    const bodyHtml = matchFirst(block, /<div class="rte-setting featured-row__subtext">([\s\S]*?)<\/div>/i) || "";
    const bodyText = textFromHtml(bodyHtml);
    const dates = parseJapaneseDateRange(bodyText) || parseEnglishDateRange(bodyText, fetchedAt.getFullYear());
    if (!dates) continue;

    const imageUrl = normalizeImageUrl(
      matchFirst(block, /<img[^>]+data-src=["']([^"']+)["']/i)
        || matchFirst(block, /<img[^>]+src=["']([^"']+)["']/i),
      source.url
    );

    const title = rawTitle
      .replace(/[【】]/g, "")
      .replace(/のお知らせ/g, "")
      .trim();

    items.push({
      id: `scraped-essence-${slugify(title)}-${dates.startDate}`,
      section: sectionForDates(dates.startDate, dates.endDate),
      title,
      venue: "essence kyoto",
      area: "Okazaki / Sakyo",
      address: "606-8344 Kyoto, Sakyo Ward, Okazaki Enshojicho, 36-1 2f",
      dates: formatDateRange(dates.startDate, dates.endDate),
      startDate: dates.startDate,
      endDate: dates.endDate,
      hours: extractHours(bodyText) || "11:00 - 18:00　会期中无休",
      status: statusForDates(dates.startDate, dates.endDate),
      artistAttendance: extractArtistAttendance(bodyText),
      sourceName: source.name,
      sourceUrl: source.url,
      imageUrl,
      imageCredit: "essence kyoto official",
      imageStatus: imageUrl ? "official" : "needs-official-image",
      posterColor: moodColorFromText(`${imageUrl}|${title}|essence kyoto`),
      confidence: "source-confirmed",
      tags: ["うつわ", "個展", "essence kyoto"]
    });
  }

  return items;
}

function extractKyotoToujiki(source, html) {
  const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => decodeHtml(match[1]).trim());
  const events = [];

  for (const script of scripts) {
    try {
      const parsed = JSON.parse(script);
      const entries = Array.isArray(parsed) ? parsed : [parsed];
      events.push(...entries.flatMap(flattenJsonLdEvents));
    } catch {
      // Ignore JSON-LD blocks that are not valid JSON after entity decoding.
    }
  }

  return events.map((event) => {
    const startDate = toDateOnly(event.startDate);
    const endDate = toDateOnly(event.endDate) || startDate;
    const imageUrl = normalizeImageUrl(Array.isArray(event.image) ? event.image[0] : event.image, source.url);
    const officialImage = imageUrl && !/no[_-]?image|\/logo\.(png|jpe?g|webp|gif|svg)(?:[?#].*)?$/i.test(imageUrl)
      ? imageUrl
      : "";
    const title = textFromHtml(event.name || "");

    return {
      id: `scraped-toujiki-${slugify(title)}-${startDate}`,
      section: sectionForDates(startDate, endDate),
      title,
      venue: "京都陶磁器会館",
      area: "Higashiyama",
      address: "583-1 Yugyomaecho, Higashiyama Ward, Kyoto, 605-0864",
      dates: formatDateRange(startDate, endDate),
      startDate,
      endDate,
      hours: "10:00 - 18:00",
      status: statusForDates(startDate, endDate),
      artistAttendance: "",
      sourceName: source.name,
      sourceUrl: event.url || source.url,
      imageUrl: officialImage,
      imageCredit: officialImage ? "京都陶磁器会館 official" : "官方图片待补",
      imageStatus: officialImage ? "official" : "needs-official-image",
      posterColor: moodColorFromText(`${officialImage}|${title}|京都陶磁器会館`),
      confidence: "source-confirmed",
      tags: ["陶芸", "京焼", "京都陶磁器会館"]
    };
  }).filter((item) => item.title && item.startDate);
}

function flattenJsonLdEvents(node) {
  if (!node || typeof node !== "object") return [];
  const type = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
  const current = type.includes("Event") ? [node] : [];
  const graph = Array.isArray(node["@graph"]) ? node["@graph"].flatMap(flattenJsonLdEvents) : [];
  return [...current, ...graph];
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 KyotoUtsuwaGuideBot/0.2 (+local editorial research)"
    }
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.text();
}

async function downloadOfficialImage(item) {
  const response = await fetch(item.imageUrl, {
    headers: { "user-agent": "Mozilla/5.0 KyotoUtsuwaGuideBot/0.2" }
  });
  if (!response.ok) throw new Error(`image ${response.status}`);
  const type = response.headers.get("content-type") || "";
  const ext = extensionFor(type, item.imageUrl);
  const filename = `${item.id}${ext}`;
  const fileUrl = new URL(filename, remoteAssetsDir);
  const bytes = new Uint8Array(await response.arrayBuffer());
  await writeFile(fileUrl, bytes);
  return `assets/remote/${filename}`;
}

function normalizeAiItem(item) {
  if (!item?.title || !item.startDate) return null;
  return {
    id: item.id || `ai-${slugify(item.title)}-${item.startDate}`,
    section: item.section || sectionForDates(item.startDate, item.endDate),
    title: item.title,
    venue: item.venue || "京都",
    area: item.area || "京都",
    address: item.address || "",
    dates: item.dates || formatDateRange(item.startDate, item.endDate),
    startDate: item.startDate,
    endDate: item.endDate || item.startDate,
    hours: item.hours || "请以官方页面为准",
    status: item.status || statusForDates(item.startDate, item.endDate),
    artistAttendance: item.artistAttendance || "",
    sourceName: item.sourceName || "AI整理",
    sourceUrl: item.sourceUrl || "",
    imageUrl: item.imageUrl || "",
    imageCredit: item.imageCredit || "",
    imageStatus: item.imageStatus || (item.imageUrl ? "official" : "needs-official-image"),
    posterColor: item.posterColor || moodColorFromText(`${item.imageUrl || ""}|${item.title}|${item.venue || ""}`),
    confidence: item.confidence || "needs-review",
    tags: item.tags || []
  };
}

function hasCompleteExhibitionInfo(item) {
  return Boolean(
    item?.title
    && item.startDate
    && item.endDate
    && item.venue
    && item.address
    && item.hours
    && item.sourceUrl
    && hasOfficialImageStatus(item)
    && item.imageUrl
  );
}

function hasOfficialImageStatus(item) {
  return ["official", "official-remote"].includes(item?.imageStatus);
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

function dedupeExhibitions(items) {
  const seen = new Set();
  const seenVenueDate = new Set();
  const output = [];
  for (const item of items) {
    const key = `${normalizeText(item.title)}|${item.startDate}|${item.venue}`;
    const venueDateKey = `${item.sourceName}|${item.venue}|${item.startDate}|${item.endDate}`;
    if (seen.has(key)) continue;
    if (/solo\s*exhibition/i.test(item.title) && seenVenueDate.has(venueDateKey)) continue;
    seen.add(key);
    seenVenueDate.add(venueDateKey);
    output.push(item);
  }
  return output;
}

function sectionForDates(startDate, endDate) {
  const today = dateOnly(fetchedAt);
  if (endDate && endDate < today) return "archive";
  if (startDate && startDate > today) return "upcoming";
  return "current";
}

function statusForDates(startDate, endDate) {
  const today = dateOnly(fetchedAt);
  if (endDate && endDate < today) return "已结束";
  if (startDate && startDate > today) return "即将展出";
  return "正在展出";
}

function parseJapaneseDateRange(text) {
  const match = text.match(/(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日[\s\S]{0,20}?-\s*(?:(\d{1,2})月)?\s*(\d{1,2})日/);
  if (!match) return null;
  const year = Number(match[1]);
  const startMonth = Number(match[2]);
  const startDay = Number(match[3]);
  const endMonth = Number(match[4] || match[2]);
  const endDay = Number(match[5]);
  return {
    startDate: ymd(year, startMonth, startDay),
    endDate: ymd(year, endMonth, endDay)
  };
}

function parseEnglishDateRange(text, fallbackYear) {
  const match = text.match(/(?:June|Jun)\.?\s*(\d{1,2})(?:st|nd|rd|th)?[\s\S]{0,30}?-\s*(\d{1,2})(?:st|nd|rd|th)?/i);
  if (!match) return null;
  return {
    startDate: ymd(fallbackYear, 6, Number(match[1])),
    endDate: ymd(fallbackYear, 6, Number(match[2]))
  };
}

function extractHours(text) {
  const match = text.match(/(?:Open\s*:?\s*)?(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})([^【。]*)?/i);
  if (!match) return "";
  const note = /会期中無休|会期中无休/.test(match[3] || "") ? "　会期中无休" : "";
  return `${match[1]} - ${match[2]}${note}`;
}

function extractArtistAttendance(text) {
  const match = text.match(/作家在廊予定日\s*[:：]\s*([^【\n。]+?)(?:\s|$)/);
  return match ? match[1].trim() : "";
}

function formatDateRange(startDate, endDate) {
  return endDate && endDate !== startDate ? `${startDate} 至 ${endDate}` : startDate;
}

function ymd(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function dateOnly(date) {
  return date.toISOString().slice(0, 10);
}

function toDateOnly(value) {
  if (!value || typeof value !== "string") return "";
  const match = value.match(/\d{4}-\d{2}-\d{2}/) || value.match(/(\d{4})\/(\d{2})\/(\d{2})/);
  if (!match) return "";
  if (match[0].includes("/")) return `${match[1]}-${match[2]}-${match[3]}`;
  return match[0];
}

function textFromHtml(value) {
  return decodeHtml(String(value || ""))
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeHtml(value) {
  return String(value || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;|&#160;/g, " ");
}

function normalizeImageUrl(value, baseUrl) {
  if (!value) return "";
  const cleaned = decodeHtml(value).replace("{width}x", "900x").trim();
  try {
    return new URL(cleaned, baseUrl).toString().replace(/^http:\/\//, "https://");
  } catch {
    return "";
  }
}

function extractOfficialImageHints(html, baseUrl) {
  const base = new URL(baseUrl);
  const hints = [];
  const patterns = [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["'][^>]*>/gi,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["'][^>]*>/gi,
    /<img[^>]+(?:src|data-src)=["']([^"']+)["'][^>]*>/gi
  ];

  for (const pattern of patterns) {
    for (const match of html.matchAll(pattern)) {
      const url = normalizeImageUrl(match[1], baseUrl);
      if (!url) continue;
      const host = new URL(url).hostname;
      if (host === base.hostname || host.endsWith(`.${base.hostname}`)) hints.push(url);
    }
  }

  return [...new Set(hints)];
}

function extensionFor(contentType, url) {
  if (/png/i.test(contentType)) return ".png";
  if (/webp/i.test(contentType)) return ".webp";
  if (/jpe?g/i.test(contentType)) return ".jpg";
  const ext = extname(new URL(url).pathname).toLowerCase();
  return ext && ext.length <= 5 ? ext : ".jpg";
}

function slugify(value) {
  return normalizeText(value)
    .replace(/[^a-z0-9一-龥ぁ-んァ-ンー]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "item";
}

function normalizeText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, "").trim();
}

function matchFirst(value, pattern) {
  return value.match(pattern)?.[1] || "";
}

async function summarizeWithOpenAI(snippetsForPrompt) {
  if (!process.env.OPENAI_API_KEY) {
    return { exhibitions: [] };
  }

  const prompt = `
你是面向中国器物爱好者的京都展讯编辑。请从公开网页片段中提取京都器物、陶芸、陶磁器、工芸、うつわ相关展览。
今天是 ${dateOnly(fetchedAt)}。按日期归类为 upcoming、current、archive，archive 只保留过去半年。
只输出 JSON，格式为 {"exhibitions":[...]}。每项字段：section,title,venue,area,dates,startDate,endDate,hours,status,artistAttendance,sourceName,sourceUrl,imageUrl,imageCredit,imageStatus,confidence,tags。
imageUrl 只能使用主办方、画廊、店铺、美术馆自己的官方网页或官方CDN图片；不能使用旅行媒体、地图用户照片、百科或聚合站图片。没有官方图片时 imageUrl 留空，imageStatus 写 needs-official-image。
不要编造网页片段中没有的展览；信息不足时 confidence 写 needs-review。

网页片段：
${JSON.stringify(snippetsForPrompt)}
`;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: prompt,
      text: { format: { type: "json_object" } }
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API ${response.status}: ${await response.text()}`);
  }

  const data = await response.json();
  const text = data.output_text || data.output?.flatMap((item) => item.content || []).map((part) => part.text || "").join("");
  return JSON.parse(text);
}
