// ============================================================
// 解药生 · 题库引擎
// 负责题目筛选、随机抽取、综合卷比例分配等核心逻辑
// ============================================================

// ---------- 章节索引（与考试大纲对齐）----------

const CHAPTERS = {
  anatomy: [
    "绪论", "基本组织", "运动系统", "消化系统", "腹膜",
    "呼吸系统", "泌尿系统", "生殖系统", "脉管系统",
    "感觉器", "神经系统", "内分泌系统"
  ],
  physiology: [
    "绪论", "细胞的基本功能", "血液", "血液循环", "呼吸",
    "消化和吸收", "能量代谢和体温", "尿的生成与排放",
    "神经系统", "感觉器官", "内分泌"
  ],
  pharmacology: [
    "药物学基础概论", "传出神经系统药", "局部麻醉药",
    "中枢神经系统药", "利尿药与脱水药", "心血管系统药",
    "血液和造血系统药", "抗过敏药", "子宫平滑肌兴奋药与抑制药",
    "呼吸系统药", "消化系统药", "激素类药", "抗微生物药", "抗恶性肿瘤药"
  ]
};

const SUBJECT_NAMES = {
  anatomy: "解剖学基础",
  physiology: "生理学基础",
  pharmacology: "药物学基础"
};

const SUBJECT_RATIO = {
  anatomy: 0.40,
  physiology: 0.30,
  pharmacology: 0.30
};

const TYPE_NAMES = {
  single: "单选题",
  multi: "多选题",
  judge: "判断题"
};

const TRAP_NAMES = {
  spatial_swap: "空间/机制偷换",
  absolute: "绝对化表述",
  clinical: "临床情境包装",
  adjacent: "易混淆毗邻结构"
};

// ---------- 筛选 ----------

/** 按条件过滤题目 */
function filterQuestions({ subjects, chapters, types, excludeIds }) {
  let pool = QUESTION_BANK;

  if (subjects && subjects.length > 0) {
    pool = pool.filter(q => subjects.includes(q.subject));
  }
  if (chapters && chapters.length > 0) {
    pool = pool.filter(q => chapters.includes(q.chapter));
  }
  if (types && types.length > 0) {
    pool = pool.filter(q => types.includes(q.type));
  }
  if (excludeIds && excludeIds.length > 0) {
    const idSet = new Set(excludeIds);
    pool = pool.filter(q => !idSet.has(q.id));
  }
  return pool;
}

// ---------- 随机化 ----------

/** Fisher-Yates 洗牌算法 */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 从题目池中随机抽取指定数量 */
function pickRandom(pool, count) {
  const shuffled = shuffle(pool);
  if (count >= shuffled.length) {
    return shuffled;
  }
  return shuffled.slice(0, count);
}

// ---------- 综合模式按比例抽题 ----------

/**
 * 综合测试模式：按4:3:3比例从三科抽题
 * 如果某科题目不够，多余配额分配给其他科
 * excludeIds: 避免本轮重复的题目ID
 */
function pickComprehensive(count, types, excludeIds) {
  const excludeSet = new Set(excludeIds || []);
  const pools = {};
  let totalAvailable = 0;

  for (const subj of ["anatomy", "physiology", "pharmacology"]) {
    pools[subj] = QUESTION_BANK.filter(q =>
      q.subject === subj &&
      (!types || types.length === 0 || types.includes(q.type)) &&
      !excludeSet.has(q.id)
    );
    totalAvailable += pools[subj].length;
  }

  // 计算每科配额
  let remain = Math.min(count, totalAvailable);
  let result = [];

  for (const subj of ["anatomy", "physiology", "pharmacology"]) {
    const quota = Math.round(count * SUBJECT_RATIO[subj]);
    const toPick = Math.min(quota, pools[subj].length);
    const picked = pickRandom(pools[subj], toPick);
    result = result.concat(picked);
    remain -= picked.length;
  }

  // 如果有剩余配额(因某科不够)，从题库仍有剩余的科补抽
  if (remain > 0) {
    const pickedIds = new Set(result.map(q => q.id));
    const remaining = QUESTION_BANK.filter(q =>
      (!types || types.length === 0 || types.includes(q.type)) &&
      !excludeSet.has(q.id) &&
      !pickedIds.has(q.id)
    );
    const extra = pickRandom(remaining, remain);
    result = result.concat(extra);
  }

  return shuffle(result);
}

// ---------- 辅助函数 ----------

/** 获取某科目的章节列表 */
function getChapters(subject) {
  return CHAPTERS[subject] || [];
}

/** 获取某章节的题目数量 */
function getQuestionCount(subject, chapter) {
  return QUESTION_BANK.filter(q =>
    q.subject === subject && q.chapter === chapter
  ).length;
}

/** 根据ID查找题目 */
function findQuestionById(id) {
  return QUESTION_BANK.find(q => q.id === id) || null;
}

/** 获取所有陷阱标签列表 */
function getAllTraps() {
  return Object.keys(TRAP_NAMES).map(key => ({
    value: key,
    label: TRAP_NAMES[key]
  }));
}
