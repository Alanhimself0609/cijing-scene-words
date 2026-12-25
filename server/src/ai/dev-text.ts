import type { SceneHint, StyleSlug, TextProvider, UnderstandInput, UnderstandResult } from "./types.js";

/**
 * 开发期演示适配器：只做「按关键词挑场景 + 拼装可展示的场景参数」，
 * 不调用任何模型、不冒充 AI 结果。所有产出在接口里带 degraded=true 与 dev 标记。
 */
const meta = {
  id: "dev-fixture",
  mode: "dev" as const,
  label: "开发演示适配器（本地规则，未调用模型）",
  degraded: true,
};

const MOOD_RULES: Array<{ re: RegExp; mood: string }> = [
  { re: /拳击|打拳|沙袋|训练|健身|撸铁|球场|篮球|跑步/, mood: "专注、用力" },
  { re: /自习|图书馆|做题|刷题|考研|学习|笔记/, mood: "安静、专注" },
  { re: /咖啡|拿铁|吧台|打工|奶茶/, mood: "松弛、忙碌" },
  { re: /厨房|做饭|炒菜|烘焙|早餐/, mood: "温热、忙乱" },
  { re: /通勤|地铁|公交|上班|下班|路上/, mood: "拥挤、清醒" },
  { re: /旅行|自驾|海边|露营|徒步/, mood: "开阔、松弛" },
  { re: /剪辑|编程|写代码|电脑|办公/, mood: "专注、安静" },
];

function moodOf(scene: SceneHint, text: string) {
  for (const r of MOOD_RULES) if (r.re.test(text) || r.re.test(scene.nameZh) || r.re.test(scene.keywords.join(" "))) return r.mood;
  return "平静、日常";
}

function timeOfDayOf(scene: SceneHint, text: string): UnderstandResult["spec"]["timeOfDay"] {
  if (/凌晨|午夜/.test(text)) return "night";
  if (/清晨|早上|早晨|上午|早饭|早餐/.test(text)) return "morning";
  if (/中午|下午|午后|午休|傍晚/.test(text)) return "afternoon";
  if (/晚上|夜里|夜|深夜|晚饭/.test(text)) return "evening";
  if (/清晨|早上|早晨|上午/.test(scene.nameZh)) return "morning";
  if (/下午|午后/.test(scene.nameZh)) return "afternoon";
  if (/夜|晚/.test(scene.nameZh)) return "evening";
  return "evening";
}

function propsOf(scene: SceneHint, text: string) {
  const base = scene.keywords.filter((k) => typeof k === "string" && k.trim().length > 0);
  const extra = text
    .split(/[，,。；;、\s]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2 && s.length <= 8);
  const merged = [...new Set([...base, ...extra])];
  return merged.slice(0, 10);
}

/**
 * 演示适配器专用的生活近义词：词库关键词偏书面（做饭/cooking/kitchen/食谱），
 * 而用户会写「做晚饭、切菜、煎牛排」。真实模型不需要这张表，它只用来让本地规则别挑错场景。
 */
const SCENE_ALIASES: Record<string, string[]> = {
  boxing: ["打拳", "沙袋", "拳套", "跳绳", "手靶", "擂台"],
  basketball: ["打球", "投篮", "运球", "球框", "球衣"],
  fitness: ["撸铁", "哑铃", "杠铃", "深蹲", "器械"],
  running: ["慢跑", "晨跑", "操场", "跑道", "配速"],
  swimming: ["泳池", "泳镜", "换气", "划水"],
  kaoyan: ["刷题", "背单词", "备考", "真题", "自习"],
  library: ["借书", "阅览", "书架", "图书馆"],
  classroom: ["上课", "教室", "老师", "讲义", "板书"],
  laboratory: ["实验", "试剂", "白大褂", "仪器"],
  dormitory: ["宿舍", "室友", "床铺", "台灯"],
  photography: ["相机", "拍照", "快门", "街拍", "构图"],
  "video-editing": ["剪视频", "剪片", "字幕", "素材", "剪辑"],
  painting: ["画画", "画布", "颜料", "调色"],
  music: ["吉他", "钢琴", "乐队", "唱歌", "排练"],
  "modeling-3d": ["建模", "网格", "渲染", "视口"],
  programming: ["写代码", "代码", "开发", "调试", "编辑器"],
  ai: ["数据集", "训练", "推理", "论文"],
  gaming: ["打游戏", "手柄", "Boss", "排位"],
  computers: ["装机", "主板", "显卡", "备份"],
  drones: ["航拍", "遥控", "飞行", "螺旋桨"],
  cooking: ["厨房", "做饭", "晚饭", "早饭", "午饭", "炒菜", "切菜", "煎", "煮", "锅", "调味", "装盘"],
  cafe: ["咖啡", "拿铁", "吧台", "磨豆", "拉花"],
  supermarket: ["买菜", "购物车", "结账", "称重", "货架"],
  party: ["生日", "聚会", "蛋糕", "举杯", "气球"],
  shopping: ["商场", "试衣", "逛街", "折扣", "尺码"],
  driving: ["开车", "路况", "方向盘", "停车", "变道"],
  airport: ["登机", "安检", "航班", "航站楼", "行李"],
  hotel: ["酒店", "入住", "客房", "前台", "退房"],
  camping: ["帐篷", "营火", "野外", "星空", "营地"],
  hiking: ["爬山", "徒步", "山顶", "山道", "云海"],
};

function scoreScene(scene: SceneHint, text: string, description: string, interests: string) {
  let score = 0;
  for (const k of scene.keywords) {
    const key = k.trim().toLowerCase();
    if (key.length >= 1 && text.toLowerCase().includes(key)) score += 3;
  }
  // 生活化近义词只在正文里生效（权重略低于词库关键词）
  for (const alias of SCENE_ALIASES[scene.slug] ?? []) {
    if (description.toLowerCase().includes(alias.toLowerCase())) score += 2;
  }
  // 兴趣标签只是弱信号：正文里写过的场景必须优先
  if (interests) {
    for (const k of scene.keywords) {
      const key = k.trim().toLowerCase();
      if (key.length >= 2 && interests.toLowerCase().includes(key)) score += 1;
    }
  }
  for (const ch of scene.nameZh) if (text.includes(ch)) score += 0.15;
  return score;
}

function pickScene(scenes: SceneHint[], text: string, description: string, interests: string) {
  let best: { scene: SceneHint; score: number } | null = null;
  for (const scene of scenes) {
    const s = scoreScene(scene, text, description, interests);
    if (!best || s > best.score) best = { scene, score: s };
  }
  return best && best.score >= 3 ? best.scene : null;
}

export const devTextProvider: TextProvider = {
  meta,
  async understand(input: UnderstandInput): Promise<UnderstandResult> {
    /** 场景只看生活描述：学习目标（考研/四六级）不该决定你在哪个场景里生活 */
    const text = input.description;
    const interests = (input.interests ?? []).filter(Boolean).join(" ");
    const scene = pickScene(input.scenes, text, input.description, interests);
    const fallback = input.scenes[0];
    if (!fallback) throw new Error("词库场景表为空，无法确定场景");

    /** 关键词全不匹配就不硬挑场景：交回管线让用户自己选，避免随便塞一个场景 */
    if (!scene) {
      return {
        spec: {
          titleZh: "",
          setting: "",
          timeOfDay: timeOfDayOf(fallback, input.description),
          mood: moodOf(fallback, input.description),
          domain: "",
          props: [],
          difficulty: input.difficulty,
          relatedClues: [],
        },
      };
    }
    const chosen = scene;
    const props = propsOf(chosen, input.description);
    while (props.length < 6) props.push(["桌子", "窗边", "地面", "手边工具", "一束光", "墙角"][props.length % 6]);

    return {
      spec: {
        titleZh: chosen.nameZh.slice(0, 12),
        setting: chosen.nameZh,
        timeOfDay: timeOfDayOf(chosen, input.description),
        mood: moodOf(chosen, input.description),
        domain: chosen.slug,
        props,
        difficulty: input.difficulty,
        relatedClues: [],
      },
      sceneSlug: chosen.slug,
    };
  },
};

export const DEV_STYLE_LABEL: Record<StyleSlug, string> = {
  "oxford-line": "牛津清线（演示图）",
  "hunt-ink": "寻物墨稿（演示图）",
  "clay-diorama": "手作陶土（演示图）",
  "warm-pixel": "暖阳像素（演示图）",
};
