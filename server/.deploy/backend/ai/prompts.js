/** Prompt 骨架与 AI-PIPELINE.md §2–§6 对齐；只在服务端拼装，组件里不出现 prompt 文本 */
const STYLE_PROMPT = {
    "oxford-line": {
        prefix: "vintage English illustrated dictionary spread, fine pen line art, watercolor flat wash, cross-hatching shadows, paper grain, calm editorial composition",
        palette: "#F4EFE3 #2A2620 #B4552D #35566F #6E7A4A #C7923F",
    },
    "hunt-ink": {
        prefix: "black-and-white ink seek-and-find illustration, dense cross-hatching, strong object silhouettes, vermilion and amber spot-color accents",
        palette: "#F7F4EC #1A1A1A #C0392B #D08A2C",
    },
    "clay-diorama": {
        prefix: "2.5D miniature clay diorama, matte polymer clay, soft natural window light, micro fingerprints, ambient occlusion, gentle tilt-shift edges",
        palette: "#C4704E #8FA07E #E8DFD2 #A8BCC4 #A98465",
    },
    "warm-pixel": {
        prefix: "retro pixel art, isometric miniature scene, warm sunlight, crisp pixel clusters, dithered shading, 24-color limit, cozy nostalgic mood",
        palette: "#F0D9A8 #2E4A3F #C86B3C #4E7A8A #E8B44F #F7EFDD",
    },
};
const NEGATIVE = "text, letters, numbers, typography, watermark, logo, signature, frame, border, collage, multiple panels, split screen, fisheye, blurry, low resolution, extra limbs, distorted hands, human face, photorealistic photo, neon glow, purple gradient, glossy plastic, oversaturated, chaotic clutter";
export function understandMessages(input) {
    const sceneHints = input.scenes.map((s) => `${s.slug}｜${s.nameZh}｜${s.keywords.join("/")}`).join("\n");
    return [
        {
            role: "system",
            content: [
                "你是英语学习内容设计师。把一段中文生活描述抽象成一个「可以被一张插画完整表达」的具体场景。",
                "只输出 JSON，不要解释、不要 markdown。",
                "场景必须单一空间、单一时间、3 个主要区域以内；人物用背影/手部，不出现正脸。",
                "props 必须是看得见、画得出的实体或动作，6–10 个；抽象概念一律转换成物体。",
                "不添加用户没提到的敏感或违法内容。",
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
                '{"titleZh":"≤12字场景名","setting":"一个具体地点","timeOfDay":"morning|afternoon|evening|night","mood":"≤8字氛围","domain":"一个英文领域词","props":["6–10个可画对象/动作"],"difficulty":"cet4|cet6|kaoyan|ielts","sceneSlug":"从可用场景里选一个 slug","relatedClues":[]}',
            ].filter(Boolean).join("\n"),
        },
    ];
}
export function enrichMessages(spec, words) {
    const items = words
        .map((w) => `${w.index}. ${w.lemma} (${w.pos}) 场景义：${w.life.zh}；考试义：${w.exam?.zh ?? "无"}`)
        .join("\n");
    return [
        {
            role: "system",
            content: [
                "你是考研/四六级/雅思词汇教研员。只做三件事：给每个词写一句中文桥接、2 条搭配、2 条例句。",
                "桥接要说清「生活义 → 考试义」的延伸关系；例句：生活 ≤14 词、考试 ≤20 词；不改词形、不编造释义。",
                "只输出 JSON。",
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
function sceneContent(spec, words) {
    return [
        `setting: ${spec.setting}, time: ${spec.timeOfDay}, mood: ${spec.mood}`,
        `props: ${spec.props.join(", ")}`,
        `objects to include (12): ${words.map((w) => w.imageHint).join("; ")}`,
    ].join("\n");
}
export function panoramaPrompt(spec, words, style) {
    const s = STYLE_PROMPT[style];
    return [
        s.prefix,
        `palette: ${s.palette}`,
        sceneContent(spec, words),
        "vertical 3:2 landscape illustration, full scene visible, no cropping of key objects",
        "6% safe margin on all sides for later annotation, single light direction, one-point perspective or isometric",
        "absolutely no text, letters, numbers, signs, logos, watermarks, UI elements; no human faces; no borders, no frames, no split panels",
        `negative: ${NEGATIVE}`,
    ].join("\n");
}
export function atlasPrompt(spec, words, style) {
    const s = STYLE_PROMPT[style];
    return [
        s.prefix,
        `palette: ${s.palette}`,
        "single illustration sheet, exactly 4 columns × 3 rows = 12 equal cells, thin 8% inner padding per cell, one single object/action per cell, centered, identical lighting and material logic across all cells, no cell borders, no captions, no numbers, no text",
        `background consistent with the main scene (${spec.setting})`,
        `objects in slot order: ${words.map((w, i) => `${i + 1}. ${w.imageHint}`).join("; ")}`,
        `negative: ${NEGATIVE}`,
    ].join("\n");
}
export function visionMessages(words) {
    const list = words.map((w, i) => `${i + 1}. ${w.lemma} — ${w.imageHint}`).join("\n");
    return [
        {
            role: "system",
            content: "你是图像标注员。给定一张场景插画和 12 个物体描述，在图中定位每个物体，输出归一化边界框（0–1，左上原点）。只输出 JSON；找不到的物体 confidence < 0.3，不要瞎猜。",
        },
        {
            role: "user",
            content: [
                `物体列表：\n${list}`,
                '输出 JSON：[{"index":1,"label":"glove","box":{"x":0.12,"y":0.35,"w":0.10,"h":0.08},"confidence":0.92}]',
            ].join("\n"),
        },
    ];
}
