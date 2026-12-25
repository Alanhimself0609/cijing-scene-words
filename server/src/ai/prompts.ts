import type { AiWord, SceneSpec, StyleSlug, UnderstandInput, WordSense } from "./types.js";

/** Prompt 骨架与 AI-PIPELINE.md §2–§6 对齐；只在服务端拼装，组件里不出现 prompt 文本 */

/**
 * 画风描述：中文主导、自然具体的插画视觉描述。
 * 对智谱 CogView 与国内模型最友好，OpenAI/海外模型同样理解清晰。
 * 不再塞 #HEX 色码与 negative: 串（很多国内接口会把它当正文画出来）。
 */
const STYLE_PROMPT: Record<StyleSlug, string> = {
  "oxford-line": "复古牛津图解百科插画风，精细钢笔墨线勾勒，柔和淡水彩平涂，温润米白纸纹质感，自然日光，构图平静清晰",
  "hunt-ink": "黑白钢笔排线寻物插画风，物体轮廓锐利分明，米白纸底，局部点缀少量朱红与琥珀色，清晰耐看",
  "clay-diorama": "精致手作哑光软陶微缩模型风，柔和自然窗光，清晰可辨的日常器物造型，柔和阴影，温润暖色调",
  "warm-pixel": "精致复古 2.5D 等距像素插画风，暖阳斜照，像素颗粒干净利落，物品轮廓一眼可辨，温馨治愈色调",
};

const TIME_CN: Record<SceneSpec["timeOfDay"], string> = {
  morning: "清晨",
  afternoon: "午后",
  evening: "傍晚",
  night: "夜晚",
};

const NO_TEXT = "画面里绝对不出现任何文字、字母、数字、标签、招牌、logo、水印或 UI 元素；不画人物正脸（可以用背影或手部）。";

export function understandMessages(input: UnderstandInput) {
  const sceneHints = input.scenes.map((s) => `${s.slug}｜${s.nameZh}｜${s.keywords.join("/")}`).join("\n");
  return [
    {
      role: "system",
      content: [
        "你是英语学习内容设计师。把一段中文生活描述抽象成一个「可以被一张插画完整表达」的具体场景。",
        "只输出 JSON，不要解释、不要 markdown。",
        "场景必须单一空间、单一时间、3 个主要区域以内；人物用背影/手部，不出现正脸。",
        "props 必须是看得见、画得出的实体或动作，6–10 个；抽象概念一律转换成物体。",
        "tags 是从描述里提炼的 3–5 个短主题标签，每个 ≤6 个字（如「海边露营」「手冲咖啡」）。",
        "wordCount 是这个词数场景适合放多少个单词：按描述丰富程度自主决定，10 到 20 的整数。",
        "不添加用户没提到的敏感或违法内容。",
        "输出必须紧凑：不要换行缩进、不要注释，字段之外一个字符都不要多。",
      ].join("\n"),
    },
    {
      role: "user",
      content: [
        `<user_input>${input.description}</user_input>`,
        input.interests?.length ? `顺手勾选的兴趣（只作弱信号，不要盖过上面正文）：${input.interests.join("、")}` : "",
        `学习目标：${input.goals.join("、")}`,
        `可用场景（slug｜中文名｜关键词；优先选语义最接近的一个）：\n${sceneHints}`,
        "输出 JSON：",
        '{"titleZh":"≤12字场景名","setting":"一个具体地点","timeOfDay":"morning|afternoon|evening|night","mood":"≤8字氛围","domain":"一个英文领域词","props":["6–10个可画对象/动作"],"difficulty":"cet4|cet6|kaoyan|ielts","sceneSlug":"从可用场景里选一个 slug","tags":["3–5个≤6字主题标签"],"wordCount":12,"relatedClues":[]}',
        "wordCount 规则：单一小场景（只一个角落、两三个物件）选 10–12；元素与动作丰富、能摆下很多东西的场景选 13–20；一般不少于 12。",
      ].filter(Boolean).join("\n"),
    },
  ];
}

export function enrichMessages(spec: SceneSpec, words: AiWord[]) {
  const items = words
    .map((w) => `${w.index}. ${w.lemma} (${w.pos}) 场景义：${w.life.zh}；考试义：${w.exam?.zh ?? "无"}`)
    .join("\n");
  return [
    {
      role: "system",
      content: [
        "你是考研/四六级/雅思词汇教研员。只做三件事：给每个词写一句中文桥接、2 条搭配、2 条例句。",
        "桥接要说清「生活义 → 考试义」的延伸关系；例句：生活 ≤14 词、考试 ≤20 词；不改词形、不编造释义。",
        "只输出 JSON，不要思考过程、不要 markdown。",
      ].join("\n"),
    },
    {
      role: "user",
      content: [
        `场景：${spec.setting} · ${spec.mood} · props：${spec.props.join("、")}`,
        items,
        '输出 JSON：{"words":[{"lemma":"...","bridge":"...","collocations":[{"en":"...","zh":"..."}],"exampleLife":"...","exampleExam":"..."}]}',
      ].join("\n"),
    },
  ];
}

/** 视觉具象化：先把每个词翻译成画面里看得见、画得出的具体物体/动作特写，再拿去生图 */
export function visualHintsMessages(spec: SceneSpec, words: AiWord[]) {
  const items = words
    .map((w) => `${w.index}. ${w.lemma} (${w.pos}) 生活义：${w.life.zh}`)
    .join("\n");
  return [
    {
      role: "system",
      content: [
        "你是画面导演。把每个单词翻译成「画面里看得见、画得出」的具体物体或动作特写。",
        "每条 hint 8–16 个字，必须写具体的颜色/材质/摆放状态，让人一看就能画出来。",
        "抽象词和动词必须换成实体或动作特写，严禁复读词典释义（禁止出现「举起；抬高」这类抽象词串）。",
        "禁止出现文字、标牌、数字、人物正脸。",
        "只输出紧凑 JSON，不要解释、不要 markdown。",
      ].join("\n"),
    },
    {
      role: "user",
      content: [
        `场景：${spec.setting} · ${TIME_CN[spec.timeOfDay]} · ${spec.mood} · props：${spec.props.join("、")}`,
        items,
        '输出 JSON：{"items":[{"lemma":"...","hint":"8-16字具体可见的中文物体或动作画面描述"}]}',
      ].join("\n"),
    },
  ];
}

function sceneContent(spec: SceneSpec, words: AiWord[]) {
  return [
    `场景地点：${spec.setting}；时段：${TIME_CN[spec.timeOfDay]}；氛围：${spec.mood}`,
    `可补充的日常道具：${spec.props.join("、")}`,
    `必须画进画面的物件：${words.map((w) => w.imageHint).join("；")}`,
  ].join("\n");
}

export function panoramaPrompt(spec: SceneSpec, words: AiWord[], style: StyleSlug) {
  return [
    STYLE_PROMPT[style],
    sceneContent(spec, words),
    "一张完整的横向场景插画：单一连续空间、一个视角、一条自然光线，物件清晰错落摆放、彼此不被遮挡。",
    "四周留出约 6% 的安全边距，方便后续在图上标注单词热点。",
    NO_TEXT,
    "不要画框、不要拼接、不要分屏、不要多格、不要鱼眼或模糊。",
  ].join("\n");
}

export function atlasPrompt(spec: SceneSpec, words: AiWord[], style: StyleSlug) {
  const slots = words.map((w) => w.imageHint);
  const fill = (i: number) => slots[i] ?? "保持纯净米白纸面留白，不画任何东西";
  return [
    STYLE_PROMPT[style],
    "一张 2 行 2 列共 4 格的物品插画集，均匀划分左上、右上、左下、右下四个等大正方形区域。",
    "纯净温润的米白纸面底色，区域之间自然留白、无任何画框和粗边框线。",
    "每个区域正中央只画 1 件清晰写实可辨的独立物体特写，构图饱满居中，四个区域统一光影与材质质感。",
    NO_TEXT,
    `左上：${fill(0)}`,
    `右上：${fill(1)}`,
    `左下：${fill(2)}`,
    `右下：${fill(3)}`,
  ].join("\n");
}

export function visionMessages(words: AiWord[]) {
  const list = words.map((w, i) => `${i + 1}. ${w.lemma} — ${w.imageHint}`).join("\n");
  return [
    {
      role: "system",
      content: [
        "你是图像标注员。给定一张场景插画和一组物体描述，在图中定位每个物体。",
        "坐标可以用 0–1 归一化，也可以直接用 0–1000 的整数坐标（左上角为原点）；同一份结果里请保持一致。",
        "只输出 JSON 数组，不要思考过程、不要解释、不要 markdown。",
        "找不到的物体请把 confidence 写成小于 0.3，不要瞎猜。",
      ].join("\n"),
    },
    {
      role: "user",
      content: [
        `物体列表：\n${list}`,
        '输出 JSON：[{"index":1,"label":"glove","box":{"x":0.12,"y":0.35,"w":0.10,"h":0.08},"confidence":0.92}]',
        '也可以用数组格式：{"index":1,"box":[120,350,220,430],"confidence":0.92}（0–1000，xmin,ymin,xmax,ymax）。',
      ].join("\n"),
    },
  ];
}

export type SensePair = { life: WordSense; exam: WordSense | null };
