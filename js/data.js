/* ============================================================
 * 公告系统共用资料 / Shared data for admin (后端) & owner view (前端)
 * 新增游戏或类别时，只需修改本档案。
 * ============================================================ */

// 类别 -> 游戏清单 (与原系统一致)
const GAME_DATA = {
    "捕鱼游戏": "捕鱼大咖、渔乐天下、丛林派对、捕鱼财神、深海狩猎",
    "棋牌对战": "二人麻将、单挑牛牛、21点、抢庄牌九、看三张抢庄牛牛、看四张抢庄牛牛、癞子牛牛、三公、对战二八杠、抢庄牛牛、通比牛牛",
    "棋牌百人": "飞禽走兽、龙虎斗、奔驰宝马、红黑大战、森林舞会、百家乐、百人牛牛、百人骰宝、万人炸金花、万人推筒子、森林舞会澳6版",
    "街机游戏": "经典水果机、美女水果机、澳6水果机、水果机",
    "越南棋牌-百人类": "色碟、斗鸡",
    "老虎机": "SSP电子",
    "真人对战": "掼蛋",
    "电子彩票": "极速澳门六合彩",
    "刮刮卡": "五福临门、好运十倍、快乐8、点石成金（刮刮卡类型）、点球大战、十倍幸运、大七、绿翡翠9、中国红、宝石之王",
    "特色游戏": "修仙渡劫、一飞冲天、宝石与地雷、星之塔、倍数挑战",
    "SSP棋牌(所有棋牌不分類)": "SSP棋牌",
    "SSP電子": "SSP電子",
    "SSP捕魚": "SSP捕魚",
    "SSP平台": "SSP平台"
};

// 整个类别维护 (类别本身即为维护对象)
const WHOLE_CATEGORIES = ["老虎机", "SSP棋牌(所有棋牌不分類)", "SSP電子", "SSP捕魚", "SSP平台"];

// 类别英文
const CATEGORY_EN = {
    "捕鱼游戏": "Fishing Games",
    "棋牌对战": "Card & Board Games (PvP)",
    "棋牌百人": "Card & Board Games (Multiplayer)",
    "街机游戏": "Arcade Games",
    "越南棋牌-百人类": "Vietnamese Card Games (Multiplayer)",
    "老虎机": "Slot Games",
    "真人对战": "Live PvP Games",
    "电子彩票": "E-Lottery",
    "刮刮卡": "Scratch Cards",
    "特色游戏": "Featured Games",
    "SSP棋牌(所有棋牌不分類)": "SSP Card & Board Games (All)",
    "SSP電子": "SSP Slot Games",
    "SSP捕魚": "SSP Fishing Games",
    "SSP平台": "SSP Platform (All)",
    "其他游戏": "Other Games"
};

// 游戏英文
const GAME_EN = {
    "捕鱼大咖": "Fishing Master",
    "渔乐天下": "Fishing World",
    "丛林派对": "Jungle Party",
    "捕鱼财神": "Fishing God of Wealth",
    "深海狩猎": "Deep Sea Hunt",
    "二人麻将": "Two-Player Mahjong",
    "单挑牛牛": "Heads-Up Niu Niu",
    "21点": "Blackjack",
    "抢庄牌九": "Banker Pai Gow",
    "看三张抢庄牛牛": "Banker Niu Niu (3 Cards Shown)",
    "看四张抢庄牛牛": "Banker Niu Niu (4 Cards Shown)",
    "癞子牛牛": "Wild Card Niu Niu",
    "三公": "San Gong",
    "对战二八杠": "Er Ba Gang (PvP)",
    "抢庄牛牛": "Banker Niu Niu",
    "通比牛牛": "Tongbi Niu Niu",
    "飞禽走兽": "Birds & Beasts",
    "龙虎斗": "Dragon Tiger",
    "奔驰宝马": "Benz & BMW",
    "红黑大战": "Red vs Black",
    "森林舞会": "Forest Party",
    "百家乐": "Baccarat",
    "百人牛牛": "Multiplayer Niu Niu",
    "百人骰宝": "Multiplayer Sic Bo",
    "万人炸金花": "Mega Zha Jin Hua",
    "万人推筒子": "Mega Tui Tong Zi",
    "森林舞会澳6版": "Forest Party (Macau 6 Edition)",
    "经典水果机": "Classic Fruit Machine",
    "美女水果机": "Beauty Fruit Machine",
    "澳6水果机": "Macau 6 Fruit Machine",
    "水果机": "Fruit Machine",
    "色碟": "Xoc Dia",
    "斗鸡": "Cockfighting",
    "斗鸡大会": "Cockfighting",
    "SSP电子": "SSP Slot Games",
    "掼蛋": "Guandan",
    "极速澳门六合彩": "Speed Macau Mark Six",
    "五福临门": "Five Blessings",
    "好运十倍": "10x Fortune",
    "快乐8": "Happy 8",
    "点石成金（刮刮卡类型）": "Midas Touch (Scratch Card)",
    "点石成金": "Midas Touch",
    "点球大战": "Penalty Shootout",
    "十倍幸运": "10x Lucky",
    "大七": "Big Seven",
    "绿翡翠9": "Green Jade 9",
    "中国红": "China Red",
    "宝石之王": "King of Gems",
    "修仙渡劫": "Immortal Ascension",
    "一飞冲天": "Sky Rocket",
    "宝石与地雷": "Gems & Mines",
    "星之塔": "Star Tower",
    "倍数挑战": "Multiplier Challenge",
    "SSP棋牌": "SSP Card & Board Games",
    "SSP電子": "SSP Slot Games",
    "SSP捕魚": "SSP Fishing Games",
    "SSP平台": "SSP Platform"
};

// 公告类型英文
const NOTICE_TYPE_EN = {
    "例行维护通知": "Scheduled Maintenance Notice",
    "临时维护通知": "Unscheduled Maintenance Notice",
    "新游戏上线通知": "New Game Launch Notice",
    "新游戏上架通知": "New Game Release Notice"
};

const STORAGE_KEY = "ssp_notice_latest";

// 业主页网址 (前后端分开部署时填写，结尾要有 /)
// 例如 "https://ssp-notice.gaunjie-dsg.workers.dev/"
// 留空 = 使用同一个网站下的 notice.html (本机测试用)
const OWNER_PAGE_URL = "https://ssp-notice.announcement-system.workers.dev/";

function ownerPageBase() {
    return OWNER_PAGE_URL ? new URL(OWNER_PAGE_URL) : new URL("notice.html", location.href);
}

// 游戏清单字串 -> 阵列
function splitGames(str) {
    return (str || "").split(/[，、, \n\t]+/).map(s => s.trim()).filter(Boolean);
}

// 公告资料 <-> URL 安全字串 (支援中文)
function encodeNotice(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = "";
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeNotice(str) {
    try {
        let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        const bin = atob(b64);
        const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
        return null;
    }
}

// "2026-12-11T14:00" (GMT+8 时间) -> 各部分
function parseLocal(value) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value || "");
    if (!m) return null;
    return { y: +m[1], M: +m[2], D: +m[3], h: +m[4], mi: +m[5] };
}

// GMT+8 时间 -> 时间戳
function gmt8ToTimestamp(value) {
    const p = parseLocal(value);
    if (!p) return null;
    return Date.UTC(p.y, p.M - 1, p.D, p.h - 8, p.mi);
}

// 目前 GMT+8 时间，datetime-local 格式
function nowGmt8Value(offsetMs = 0) {
    return new Date(Date.now() + offsetMs + 8 * 3600000).toISOString().slice(0, 16);
}

// 后台类别按钮显示名称
const CHIP_LABEL = {
    "SSP棋牌(所有棋牌不分類)": "SSP棋牌",
    "SSP平台": "SSP平台(全平台)"
};
