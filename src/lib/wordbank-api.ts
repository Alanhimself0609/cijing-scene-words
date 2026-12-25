"use client";

/**
 * 词库前端客户端：只访问同源的 /api/v1/*（由 Next 的代理转发到后端），
 * 前端代码里不出现任何后端地址与数据库信息。
 */

export type ExamTagItem = {
  slug: string;
  nameZh: string;
  tagSource: string;
  verified: boolean;
  examFrequency: number | null;
  frequencyScope: string | null;
  source: { id: string; name: string; license: string };
};

export type SenseItem = {
  id: string;
  pos: string | null;
  definitionEn: string | null;
  glossZh: string | null;
  senseType: string | null;
  senseRank: number;
  synsetId: string | null;
  source: { id: string; name: string; license: string };
};

export type WordbankWord = {
  id: string;
  word: string;
  lemma: string;
  phoneticUk: string | null;
  phoneticUs: string | null;
  frequency: number | null;
  difficulty: string | null;
  posList: string[];
  reviewStatus: string;
  glossZh: string | null;
  extendedZh: string | null;
  primaryPos: string | null;
  senseCount: number;
  senses: SenseItem[];
  examTags: ExamTagItem[];
  scenes: {
    slug: string;
    nameZh: string;
    relevance: number;
    visualScore: number;
    drawable: boolean;
    senseId: string | null;
  }[];
  source: { id: string; name: string; license: string; commercialStatus: string };
};

export type RecommendedWord = WordbankWord & {
  matchScore: number | null;
  scoreBreakdown: Record<string, number | null> | null;
  sceneMatch: {
    slug: string;
    nameZh: string;
    relevance: number;
    visualScore: number;
    drawable: string | null;
    senseId: string | null;
    curatedNote: string | null;
  };
  /** 场景义（与词条通用释义分开）：curatedGlossZh 优先，其次该场景所绑义项的中文 */
  sceneGloss: {
    glossZh: string | null;
    curatedGlossZh: string | null;
    definitionEn: string | null;
    reviewStatus: "unreviewed" | "curated" | "pending" | "demo";
    source: string | null;
  };
  locked: boolean;
};

export type RecommendMeta = {
  scene: { slug: string; nameZh: string; nameEn: string; groupNameZh: string };
  exams: string[];
  requested: number;
  returned: number;
  shortfall: number;
  sceneCandidateTotal: number;
  evaluated: number;
  excluded: { mastered: number; recent: number; explicit: number };
  effectiveWeights: Record<string, number>;
  droppedDimensions: string[];
  note?: string;
};

export type SceneItem = {
  slug: string;
  nameZh: string;
  nameEn: string;
  groupSlug: string;
  groupNameZh: string;
  wordCount: number;
  description?: string | null;
};

export type ExamItem = {
  slug: string;
  nameZh: string;
  nameEn: string;
  level: number;
  tagCount: number;
  verifiedCount: number;
  hasVerifiedList: boolean;
  hasRealFrequency: boolean;
  note: string | null;
};

export class WordbankError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      ...init,
      cache: "no-store",
      headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
    });
  } catch {
    throw new WordbankError("NETWORK", "词库服务暂时连不上，已切换到固定体验词表。");
  }
  const payload = (await res.json().catch(() => null)) as
    | { ok: true; data: T }
    | { ok: false; error: { code: string; message: string } }
    | null;
  if (!payload || !payload.ok) {
    throw new WordbankError(
      payload?.error?.code ?? "UNKNOWN",
      payload?.error?.message ?? `请求失败（HTTP ${res.status}）`,
    );
  }
  return payload.data;
}

export type WordListPage = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  items: WordbankWord[];
};

export function listWords(input: { q?: string; exam?: string; scene?: string; take?: number; skip?: number }) {
  const params = new URLSearchParams();
  if (input.q) params.set("q", input.q);
  if (input.exam) params.set("exam", input.exam);
  if (input.scene) params.set("scene", input.scene);
  params.set("take", String(input.take ?? 20));
  params.set("skip", String(input.skip ?? 0));
  return call<WordListPage>(`/api/v1/words?${params.toString()}`);
}

export function getWordDetail(id: string) {
  return call<WordbankWord & { sceneRelations: { slug: string; nameZh: string; groupNameZh: string; relevance: number }[] }>(
    `/api/v1/words/${encodeURIComponent(id)}`
  );
}

export function getScenes() {
  return call<{ groups: { slug: string; nameZh: string }[]; total: number; items: SceneItem[] }>("/api/v1/scenes");
}

export function getExams() {
  return call<{ items: ExamItem[]; attribution: string }>("/api/v1/exams");
}

export function recommendWords(input: {
  scene: string;
  exams?: string[];
  limit?: number;
  userKey?: string;
  locked?: string[];
  exclude?: string[];
  seed?: number;
}) {
  return call<{ items: RecommendedWord[]; meta: RecommendMeta }>("/api/v1/words/recommend", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function replaceWord(input: {
  scene: string;
  exams?: string[];
  replaceWordId: string;
  currentIds?: string[];
  userKey?: string;
  locked?: string[];
  limit?: number;
}) {
  return call<{ items: RecommendedWord[]; meta: RecommendMeta }>("/api/v1/words/replace", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function getWordbankStats() {
  return call<{
    words: {
      total: number;
      polysemous: number;
      withSenses: number;
      missingPhoneticUk: number;
      missingUsPhonetic: number;
      missingChineseGloss: number;
      pendingReview: number;
    };
    scenes: { total: number };
    exams: { slug: string; nameZh: string; tagCount: number; verifiedCount: number; note: string | null }[];
    senseTypes: { senseType: string | null; count: number }[];
    sources: {
      total: number;
      approved: number;
      list: {
        id: string;
        name: string;
        repoUrl: string | null;
        version: string | null;
        license: string;
        licenseUrl: string | null;
        originalAuthor: string | null;
        commercialStatus: string;
        attribution: string | null;
        fieldsUsed: string[];
        importedAt: string;
        notes: string | null;
        _count: { words: number; senses: number };
      }[];
    };
  }>("/api/v1/stats");
}

export function adminOverview(token: string) {
  return call<unknown>("/api/v1/admin/overview", { headers: { "x-admin-token": token } });
}
