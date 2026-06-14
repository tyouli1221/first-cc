// ============================================================
// 解药生 · 单招题库
// 题型: single(单选) / multi(多选) / judge(判断)
// 陷阱: spatial_swap(空间/机制偷换) / absolute(绝对化表述)
//       clinical(临床情境包装) / adjacent(易混淆毗邻)
// 难度: 1=基础  2=进阶  3=拔高
// ============================================================

const QUESTION_BANK = [

  // ========================
  // 解剖学基础 (anatomy)
  // ========================

  // ---- 第1章 绪论 ----
  {
    id: "anat-001", subject: "anatomy", chapter: "绪论", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "解剖学姿势中，描述"靠近身体正中面"的方位术语是？",
    options: ["A. 内侧", "B. 外侧", "C. 近侧", "D. 远侧"],
    answer: 0,
    explanation: "内侧指靠近身体正中面，外侧指远离正中面。注意区分"内侧/外侧"（距正中面）与"近侧/远侧"（距肢体根部）这两组易混淆的方位术语。"
  },
  {
    id: "anat-002", subject: "anatomy", chapter: "绪论", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "下列方位术语中，描述"离身体正中面较远"的是？",
    options: ["A. 内侧", "B. 外侧", "C. 近侧", "D. 上侧"],
    answer: 1,
    explanation: "外侧是指远离身体正中面的方向，与内侧相对。容易与描述肢体距离关系的"近侧/远侧"搞混，注意区分方位参照系。"
  },
  {
    id: "anat-003", subject: "anatomy", chapter: "绪论", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "解剖学姿势中，手掌、足尖均朝向前方。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "标准解剖学姿势：身体直立，两眼平视前方，上肢下垂，手掌朝前，下肢并拢，足尖朝前。这是描述人体结构的统一参考姿势。"
  },

  // ---- 第2章 基本组织 ----
  {
    id: "anat-004", subject: "anatomy", chapter: "基本组织", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "被覆上皮的分类依据是？",
    options: ["A. 细胞的层数和浅层细胞的形态", "B. 细胞的层数和深层细胞的形态", "C. 细胞的大小和形状", "D. 细胞的排列方向和数量"],
    answer: 0,
    explanation: "被覆上皮按细胞层数分为单层和复层，按浅层（表层）细胞形态分为扁平、立方、柱状。注意是看"浅层"而非"深层"细胞形态，这是常见混淆点。"
  },
  {
    id: "anat-005", subject: "anatomy", chapter: "基本组织", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "关于血细胞的正常值，下列哪项是错误的？",
    options: ["A. 红细胞男性为 (4.0~5.5)×10¹²/L", "B. 红细胞女性为 (3.5~5.0)×10¹²/L", "C. 白细胞为 (4.0~10.0)×10⁹/L", "D. 血小板为 (100~300)×10¹²/L"],
    answer: 3,
    explanation: "血小板的单位是 ×10⁹/L，正常值为 (100~300)×10⁹/L，不是 ×10¹²/L。数值与单位之间的偷换是真题常见陷阱。"
  },
  {
    id: "anat-006", subject: "anatomy", chapter: "基本组织", type: "single", difficulty: 1,
    trap: "absolute",
    question: "下列关于神经元结构的说法，正确的是？",
    options: ["A. 所有神经元均有髓鞘包裹", "B. 神经元由胞体和突起两部分组成", "C. 树突只有一根，轴突有多根", "D. 神经元均只有一个轴突"],
    answer: 1,
    explanation: "神经元由胞体和突起（树突和轴突）两部分组成。A错在"均有"——并非所有神经元都有髓鞘；C把树突和轴突数量说反了；D中有一些特殊神经元可以有多个轴突。"
  },
  {
    id: "anat-007", subject: "anatomy", chapter: "基本组织", type: "judge", difficulty: 1,
    trap: "adjacent",
    question: "闰盘是心肌细胞间的连接结构，位于骨骼肌中。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "闰盘是心肌特有的结构，是心肌细胞间的连接，不存在于骨骼肌中。心肌与骨骼肌的微细结构差异是高频考点。"
  },

  // ---- 第3章 运动系统 ----
  {
    id: "anat-008", subject: "anatomy", chapter: "运动系统", type: "single", difficulty: 1,
    trap: "clinical",
    question: "护士为患者进行臀大肌注射时，选择臀部外上象限，其解剖学依据是避免损伤？",
    options: ["A. 坐骨神经", "B. 股神经", "C. 闭孔神经", "D. 股外侧皮神经"],
    answer: 0,
    explanation: "臀大肌外上象限远离坐骨神经走行区域，是临床肌肉注射的安全区。内下象限靠近坐骨神经，注射可能损伤神经导致下肢瘫痪。"
  },
  {
    id: "anat-009", subject: "anatomy", chapter: "运动系统", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "脊柱的生理弯曲中，向前凸出的是？",
    options: ["A. 颈曲和胸曲", "B. 颈曲和腰曲", "C. 胸曲和骶曲", "D. 腰曲和骶曲"],
    answer: 1,
    explanation: "脊柱四个生理弯曲：颈曲（凸向前）、胸曲（凸向后）、腰曲（凸向前）、骶曲（凸向后）。口诀：颈腰前，胸骶后。易混淆的是把颈曲和胸曲方向搞反。"
  },
  {
    id: "anat-010", subject: "anatomy", chapter: "运动系统", type: "multi", difficulty: 2,
    trap: "adjacent",
    question: "属于脑颅骨的有？（多选）",
    options: ["A. 额骨", "B. 颧骨", "C. 颞骨", "D. 上颌骨"],
    answer: [0, 2],
    explanation: "脑颅骨包括额骨、顶骨、颞骨、枕骨、筛骨、蝶骨共8块。颧骨和上颌骨属于面颅骨。脑颅骨与面颅骨的分类是常见考点，注意颞骨（脑颅）vs 颧骨（面颅）发音相似但分类不同。"
  },
  {
    id: "anat-011", subject: "anatomy", chapter: "运动系统", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "肩关节囊最薄弱的部位是？",
    options: ["A. 前壁", "B. 后壁", "C. 上壁", "D. 下壁"],
    answer: 3,
    explanation: "肩关节囊的下壁最为薄弱，肩关节脱位多发生在此处（肩关节前下脱位最常见）。不要误以为前壁最薄弱——前壁有肌腱和韧带加强。"
  },
  {
    id: "anat-012", subject: "anatomy", chapter: "运动系统", type: "judge", difficulty: 2,
    trap: "absolute",
    question: "关节的基本结构均包括关节面、关节囊和关节腔三部分。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "关节的基本结构确实包括关节面、关节囊和关节腔，这是所有滑膜关节（动关节）都具备的三大基本结构。注意与关节的辅助结构（韧带、关节盘等）区分。"
  },

  // ---- 第4章 消化系统 ----
  {
    id: "anat-013", subject: "anatomy", chapter: "消化系统", type: "single", difficulty: 1,
    trap: "clinical",
    question: "为患者插胃管时，胃管需经过食管的三个狭窄处，其中最窄且距中切牙约15cm的是？",
    options: ["A. 食管起始处（第一狭窄）", "B. 与左主支气管交叉处（第二狭窄）", "C. 穿膈肌食管裂孔处（第三狭窄）", "D. 贲门处"],
    answer: 0,
    explanation: "食管三个狭窄：第一狭窄在起始处（距中切牙约15cm，最窄），第二狭窄在与左主支气管交叉处（距中切牙约25cm），第三狭窄在穿膈食管裂孔处（距中切牙约40cm）。插胃管时需注意三个狭窄的位置。"
  },
  {
    id: "anat-014", subject: "anatomy", chapter: "消化系统", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "消化管的上、下消化道分界标志是？",
    options: ["A. 十二指肠空肠曲", "B. 十二指肠悬韧带（Treitz韧带）", "C. 回盲瓣", "D. 幽门"],
    answer: 1,
    explanation: "临床上以十二指肠悬韧带（Treitz韧带）为界，以上为上消化道（口腔→十二指肠），以下为下消化道（空肠→肛管）。注意不要和回盲瓣（小肠与大肠分界）混淆。"
  },
  {
    id: "anat-015", subject: "anatomy", chapter: "消化系统", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "输胆管道中，肝总管与胆囊管汇合形成？",
    options: ["A. 肝管", "B. 胆总管", "C. 胰管", "D. 肝胰壶腹"],
    answer: 1,
    explanation: "肝总管由左右肝管汇合而成，肝总管再与胆囊管汇合形成胆总管。注意区分：肝总管 + 胆囊管 → 胆总管；胆总管 + 胰管 → 肝胰壶腹。管道逐级汇合是这个章节的难点。"
  },
  {
    id: "anat-016", subject: "anatomy", chapter: "消化系统", type: "multi", difficulty: 2,
    trap: "spatial_swap",
    question: "关于胃的形态和位置，正确的有？（多选）",
    options: [
      "A. 胃大部分位于左季肋区",
      "B. 胃的入口为贲门，出口为幽门",
      "C. 胃大部分位于右季肋区",
      "D. 胃小弯在胃的右侧缘，胃大弯在左侧缘"
    ],
    answer: [0, 1],
    explanation: "胃大部分位于左季肋区（非右侧），入口为贲门接食管，出口为幽门接十二指肠。C错误地把方向搞反了；D中胃小弯在胃的右上缘（非右侧），表述不准确。"
  },
  {
    id: "anat-017", subject: "anatomy", chapter: "消化系统", type: "judge", difficulty: 1,
    trap: "adjacent",
    question: "肝小叶是肝的基本结构和功能单位，肝门管区位于相邻肝小叶之间。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "肝小叶呈六角棱柱形，相邻肝小叶之间有肝门管区（肝三联：小叶间动脉、小叶间静脉、小叶间胆管）。这是肝微细结构的核心概念。"
  },

  // ---- 第5章 腹膜 ----
  {
    id: "anat-018", subject: "anatomy", chapter: "腹膜", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "腹膜腔与腹腔的关系，正确的描述是？",
    options: ["A. 腹膜腔等于腹腔", "B. 腹膜腔是腹膜脏层和壁层之间的潜在腔隙", "C. 腹腔包含在腹膜腔内", "D. 两者没有关系"],
    answer: 1,
    explanation: "腹膜腔是腹膜脏层与壁层之间的潜在性腔隙。腹腔比腹膜腔范围大——腹腔内的脏器有些位于腹膜腔内（腹膜内位器官），有些在腹膜后方（腹膜后位器官）。两者不是同一概念。"
  },
  {
    id: "anat-019", subject: "anatomy", chapter: "腹膜", type: "judge", difficulty: 2,
    trap: "absolute",
    question: "所有腹腔脏器均被腹膜完全包裹。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "并非所有腹腔脏器都被腹膜完全包裹。根据与腹膜的关系，可分为腹膜内位器官（如胃、空肠）、腹膜间位器官（如肝、子宫）和腹膜外位器官（如肾、胰）。"均"字是本题的陷阱。"
  },

  // ---- 第6章 呼吸系统 ----
  {
    id: "anat-020", subject: "anatomy", chapter: "呼吸系统", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "上呼吸道与下呼吸道的分界标志是？",
    options: ["A. 喉", "B. 气管杈", "C. 环状软骨下缘", "D. 声门裂"],
    answer: 2,
    explanation: "临床上以环状软骨下缘为界，以上为上呼吸道（鼻、咽、喉），以下为下呼吸道（气管、支气管等）。注意不要和喉的声门裂（喉腔最窄处）或气管杈混淆。"
  },
  {
    id: "anat-021", subject: "anatomy", chapter: "呼吸系统", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "右主支气管与左主支气管相比，其特点是？",
    options: ["A. 细而长，走行较水平", "B. 粗而短，走行较陡直", "C. 粗而长，走行较水平", "D. 细而短，走行较陡直"],
    answer: 1,
    explanation: "右主支气管粗、短、走行陡直，因此气管异物容易坠入右主支气管。左主支气管细、长、走行较水平。左右特点切勿搞反。"
  },
  {
    id: "anat-022", subject: "anatomy", chapter: "呼吸系统", type: "multi", difficulty: 2,
    trap: "adjacent",
    question: "开口于中鼻道的鼻旁窦有？（多选）",
    options: ["A. 额窦", "B. 上颌窦", "C. 蝶窦", "D. 筛窦前、中群"],
    answer: [0, 1, 3],
    explanation: "额窦、上颌窦和筛窦前中群开口于中鼻道；蝶窦开口于蝶筛隐窝；筛窦后群开口于上鼻道。各鼻旁窦的开口部位是经典考点，需要逐个记忆。"
  },
  {
    id: "anat-023", subject: "anatomy", chapter: "呼吸系统", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "组成血气屏障（呼吸膜）的结构不包括？",
    options: ["A. 肺泡上皮", "B. 毛细血管内皮", "C. 肺泡上皮和毛细血管内皮的基膜", "D. 肺泡隔内的弹性纤维"],
    answer: 3,
    explanation: "血气屏障（呼吸膜）由肺泡上皮、上皮基膜、毛细血管内皮的基膜和毛细血管内皮组成。肺泡隔内的弹性纤维、巨噬细胞等不属于血气屏障结构。这是肺呼吸部微细结构中的易混淆概念。"
  },
  {
    id: "anat-024", subject: "anatomy", chapter: "呼吸系统", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "肋膈隐窝位于肋胸膜与膈胸膜的反折处，是胸膜腔的最低点。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "肋膈隐窝是肋胸膜与膈胸膜反折形成的半环状间隙，是胸膜腔最低点，胸膜腔积液首先积聚于此。这是临床胸膜腔穿刺常用的部位。"
  },

  // ---- 第7章 泌尿系统 ----
  {
    id: "anat-025", subject: "anatomy", chapter: "泌尿系统", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "肾单位由哪两部分组成？",
    options: ["A. 肾小体和肾小管", "B. 肾小球和肾小囊", "C. 肾皮质和肾髓质", "D. 血管球和肾小管"],
    answer: 0,
    explanation: "肾单位=肾小体（肾小球+肾小囊）+肾小管。注意区分"肾单位"与"肾小体"的层次关系，考试常在这些概念间制造混淆。"
  },
  {
    id: "anat-026", subject: "anatomy", chapter: "泌尿系统", type: "single", difficulty: 1,
    trap: "clinical",
    question: "输尿管结石最易嵌顿的部位是？",
    options: ["A. 输尿管起始处", "B. 跨越髂血管处", "C. 穿膀胱壁处", "D. 三个生理狭窄处均可"],
    answer: 3,
    explanation: "输尿管有三个生理狭窄：①起始处（肾盂与输尿管移行处）②跨越髂血管处③穿膀胱壁处（壁内部）。这三个狭窄都是结石容易嵌顿的位置。"
  },
  {
    id: "anat-027", subject: "anatomy", chapter: "泌尿系统", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "滤过屏障（血-尿屏障）的结构不包括？",
    options: ["A. 有孔毛细血管内皮", "B. 基膜", "C. 足细胞裂孔膜", "D. 肾小管上皮细胞"],
    answer: 3,
    explanation: "滤过屏障由三层构成：有孔毛细血管内皮→基膜→足细胞裂孔膜。肾小管上皮细胞不属于滤过屏障，不要把肾小体的滤过功能和肾小管的重吸收功能混淆。"
  },
  {
    id: "anat-028", subject: "anatomy", chapter: "泌尿系统", type: "judge", difficulty: 1,
    trap: "adjacent",
    question: "膀胱三角位于膀胱底的内面，由两侧输尿管口和尿道内口围成。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "膀胱三角是膀胱底内面由两个输尿管口和尿道内口围成的三角形区域，此处黏膜光滑无皱襞，是膀胱肿瘤的好发部位。"
  },

  // ---- 第8章 生殖系统 ----
  {
    id: "anat-029", subject: "anatomy", chapter: "生殖系统", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "男性尿道最狭窄的部位是？",
    options: ["A. 尿道内口", "B. 尿道膜部", "C. 尿道外口", "D. 尿道球部"],
    answer: 2,
    explanation: "男性尿道三个狭窄：尿道内口、尿道膜部和尿道外口，其中尿道外口最狭窄。三个狭窄从内到外依次为：尿道内口→膜部→外口，外口最窄。"
  },
  {
    id: "anat-030", subject: "anatomy", chapter: "生殖系统", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "正常子宫的姿势为？",
    options: ["A. 前倾前屈位", "B. 后倾后屈位", "C. 前倾后屈位", "D. 后倾前屈位"],
    answer: 0,
    explanation: "正常子宫呈前倾前屈位——前倾指子宫长轴与阴道长轴之间呈向前开放的角度，前屈指子宫体与子宫颈之间的弯曲向前。此姿势有利于经血排出和精子进入。前后概念切勿搞混。"
  },
  {
    id: "anat-031", subject: "anatomy", chapter: "生殖系统", type: "multi", difficulty: 2,
    trap: "adjacent",
    question: "维持子宫正常位置的主要结构有？（多选）",
    options: [
      "A. 子宫阔韧带（限制子宫向两侧移动）",
      "B. 子宫圆韧带（维持子宫前倾）",
      "C. 子宫主韧带（防止子宫脱垂）",
      "D. 骶子宫韧带（维持子宫后倾）"
    ],
    answer: [0, 1, 2],
    explanation: "四对子宫韧带：阔韧带（侧移限制）、圆韧带（维持前倾）、主韧带（防脱垂）、骶子宫韧带（维持前倾，非后倾）。D错误——骶子宫韧带向后牵引子宫颈，协同维持前倾位（不是后倾）。"
  },
  {
    id: "anat-032", subject: "anatomy", chapter: "生殖系统", type: "judge", difficulty: 1,
    trap: "adjacent",
    question: "输卵管由内侧向外侧依次分为：子宫部、峡部、壶腹部和漏斗部。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "输卵管自内侧向外侧分为四部：子宫部（最内）→峡部（最细，结扎常用）→壶腹部（最粗，受精部位）→漏斗部（最外，输卵管伞开口于腹腔）。"
  },

  // ---- 第9章 脉管系统 ----
  {
    id: "anat-033", subject: "anatomy", chapter: "脉管系统", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "体循环（大循环）的途径是？",
    options: [
      "A. 左心室 → 主动脉 → 全身毛细血管 → 上下腔静脉 → 右心房",
      "B. 右心室 → 肺动脉 → 肺毛细血管 → 肺静脉 → 左心房",
      "C. 左心室 → 肺动脉 → 肺毛细血管 → 肺静脉 → 左心房",
      "D. 右心室 → 主动脉 → 全身毛细血管 → 上下腔静脉 → 右心房"
    ],
    answer: 0,
    explanation: "体循环：左心室→主动脉→全身毛细血管→上下腔静脉→右心房。B是肺循环。C/D把体循环和肺循环的起点/血管搞混了——两套循环的起点（左心vs右心）和血管（主动脉vs肺动脉）切勿搞反。"
  },
  {
    id: "anat-034", subject: "anatomy", chapter: "脉管系统", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "心尖的正常位置在？",
    options: [
      "A. 左侧第5肋间隙，锁骨中线内侧1~2cm",
      "B. 右侧第5肋间隙，锁骨中线内侧1~2cm",
      "C. 左侧第3肋间隙，胸骨左缘",
      "D. 右侧第3肋间隙，胸骨右缘"
    ],
    answer: 0,
    explanation: "心尖位于左侧第5肋间隙、锁骨中线内侧1~2cm处，此处可触及心尖搏动。注意心尖在左侧（非右侧），心的大部分也在身体正中线左侧。"
  },
  {
    id: "anat-035", subject: "anatomy", chapter: "脉管系统", type: "multi", difficulty: 2,
    trap: "adjacent",
    question: "主动脉弓凸侧发出的大分支有？（多选）",
    options: ["A. 头臂干（无名动脉）", "B. 左颈总动脉", "C. 左锁骨下动脉", "D. 右锁骨下动脉"],
    answer: [0, 1, 2],
    explanation: "主动脉弓凸侧三大分支（从右到左）：头臂干→左颈总动脉→左锁骨下动脉。注意右锁骨下动脉是头臂干的分支之一，不是主动脉弓的直接分支。"
  },
  {
    id: "anat-036", subject: "anatomy", chapter: "脉管系统", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "关于中动脉管壁结构的描述，最显著的特征是？",
    options: ["A. 内弹性膜不明显", "B. 中膜由大量平滑肌组成", "C. 外膜比中膜厚", "D. 内皮下层极薄"],
    answer: 1,
    explanation: "中动脉（肌性动脉）最显著的特征是中膜含有大量平滑肌（可达20~40层），内弹性膜明显。大动脉为弹性动脉（中膜含大量弹性膜），小动脉中膜平滑肌层数少。三种动脉的结构差异是常考点。"
  },
  {
    id: "anat-037", subject: "anatomy", chapter: "脉管系统", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "全身所有静脉内均有静脉瓣。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "并非所有静脉都有静脉瓣——门静脉、上腔静脉、下腔静脉等大静脉以及颅内静脉等就没有静脉瓣。四肢静脉瓣较丰富。"所有"二字是典型的绝对化陷阱。"
  },

  // ---- 第10章 感觉器 ----
  {
    id: "anat-038", subject: "anatomy", chapter: "感觉器", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "眼球壁中层（血管膜）不包括？",
    options: ["A. 虹膜", "B. 睫状体", "C. 脉络膜", "D. 巩膜"],
    answer: 3,
    explanation: "眼球壁分三层——外层（纤维膜）：角膜+巩膜；中层（血管膜）：虹膜+睫状体+脉络膜；内层（视网膜）。巩膜属于外层（纤维膜），而非中层。注意层与层之间的归属。"
  },
  {
    id: "anat-039", subject: "anatomy", chapter: "感觉器", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "鼓室（中耳鼓室）内的三块听小骨由外向内排列依次为？",
    options: ["A. 锤骨、砧骨、镫骨", "B. 砧骨、锤骨、镫骨", "C. 镫骨、砧骨、锤骨", "D. 锤骨、镫骨、砧骨"],
    answer: 0,
    explanation: "听小骨链由外向内：锤骨（连鼓膜）→砧骨→镫骨（连前庭窗），顺序不可乱。口决：锤-砧-镫。排列方向容易搞反。"
  },
  {
    id: "anat-040", subject: "anatomy", chapter: "感觉器", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "声波的传导途径中，听觉感受器（螺旋器/Corti器）位于耳蜗的鼓阶中。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "螺旋器（Corti器，听觉感受器）位于耳蜗的蜗管（中阶）的基底膜上，而非鼓阶。耳蜗横切面分为三个管腔：前庭阶、蜗管（中阶）、鼓阶。螺旋器在蜗管中。"
  },

  // ---- 第11章 神经系统 ----
  {
    id: "anat-041", subject: "anatomy", chapter: "神经系统", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "脊髓灰质中，前角内含有？",
    options: ["A. 感觉神经元胞体", "B. 运动神经元胞体", "C. 中间神经元胞体", "D. 交感神经元胞体"],
    answer: 1,
    explanation: "脊髓灰质前角（前柱）含运动神经元胞体（支配骨骼肌），后角含感觉神经元胞体（接受感觉传入），侧角含交感神经元胞体（T1~L3）。前角-运动/后角-感觉的对应关系容易搞混。"
  },
  {
    id: "anat-042", subject: "anatomy", chapter: "神经系统", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "大脑皮质躯体感觉中枢（第一躯体感觉区）位于？",
    options: ["A. 中央前回和中央旁小叶前部", "B. 中央后回和中央旁小叶后部", "C. 颞横回", "D. 距状沟两侧"],
    answer: 1,
    explanation: "躯体感觉中枢在中央后回和中央旁小叶后部（顶叶），躯体运动中枢在中央前回和中央旁小叶前部（额叶）。中央前回=运动，中央后回=感觉——前后方向切勿搞反！"
  },
  {
    id: "anat-043", subject: "anatomy", chapter: "神经系统", type: "multi", difficulty: 2,
    trap: "adjacent",
    question: "属于混合性脑神经的有？（多选）",
    options: ["A. 三叉神经（Ⅴ）", "B. 面神经（Ⅶ）", "C. 视神经（Ⅱ）", "D. 迷走神经（Ⅹ）"],
    answer: [0, 1, 3],
    explanation: "脑神经按性质可分为感觉性（Ⅰ嗅、Ⅱ视、Ⅷ前庭蜗）、运动性（Ⅲ动眼、Ⅳ滑车、Ⅵ展、Ⅺ副、Ⅻ舌下）和混合性（Ⅴ三叉、Ⅶ面、Ⅸ舌咽、Ⅹ迷走）。视神经（Ⅱ）是纯感觉性神经。"
  },
  {
    id: "anat-044", subject: "anatomy", chapter: "神经系统", type: "single", difficulty: 3,
    trap: "adjacent",
    question: "内囊位于？",
    options: ["A. 尾状核、背侧丘脑与豆状核之间", "B. 尾状核与壳之间", "C. 壳与苍白球之间", "D. 小脑与脑桥之间"],
    answer: 0,
    explanation: "内囊是位于尾状核、背侧丘脑与豆状核之间的白质纤维束。内囊后肢有皮质脊髓束通过，此部位出血（内囊出血）可引起对侧偏瘫（三偏综合征）。"
  },
  {
    id: "anat-045", subject: "anatomy", chapter: "神经系统", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "脑脊液由侧脑室经室间孔流入第三脑室，再经中脑水管流入第四脑室。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "脑脊液循环通路：侧脑室→室间孔→第三脑室→中脑水管→第四脑室→正中孔和外侧孔→蛛网膜下隙→蛛网膜粒→上矢状窦。流通方向为自上而下。"
  },

  // ---- 第12章 内分泌系统 ----
  {
    id: "anat-046", subject: "anatomy", chapter: "内分泌系统", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "甲状腺位于颈前部，其侧叶位于？",
    options: ["A. 喉和气管的两侧", "B. 咽和食管的两侧", "C. 脊柱的两侧", "D. 颈总动脉的两侧"],
    answer: 0,
    explanation: "甲状腺呈"H"形，分为左右两个侧叶和中间的峡部，侧叶贴附于喉和气管上段的两侧。注意区分喉（前方、靠上）和食管（后方），甲状腺与喉和气管的关系更密切。"
  },
  {
    id: "anat-047", subject: "anatomy", chapter: "内分泌系统", type: "judge", difficulty: 2,
    trap: "spatial_swap",
    question: "肾上腺位于肾的上方，左侧肾上腺呈三角形，右侧肾上腺呈半月形。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "肾上腺确实位于肾的上方，但形态是：左侧为半月形，右侧为三角形——题目恰好把左右形态说反了。左右器官形态的互换是空间偷换类陷阱的经典手法。"
  },


  // ========================
  // 生理学基础 (physiology)
  // ========================

  // ---- 第1章 绪论 ----
  {
    id: "phys-001", subject: "physiology", chapter: "绪论", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "内环境稳态是指？",
    options: [
      "A. 细胞内液化学成分保持绝对不变",
      "B. 细胞外液的化学成分和理化性质保持相对恒定",
      "C. 血液的化学成分保持绝对恒定",
      "D. 细胞内液和细胞外液均保持恒定"
    ],
    answer: 1,
    explanation: "内环境即细胞外液（包括血浆、组织液等），内环境稳态指细胞外液的化学成分和理化性质保持动态的相对恒定，而非绝对不变。注意内环境=细胞外液≠细胞内液。"
  },
  {
    id: "phys-002", subject: "physiology", chapter: "绪论", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "正反馈调节的生理意义是？",
    options: [
      "A. 维持机体内环境的稳定",
      "B. 使某种生理活动迅速完成",
      "C. 维持血压的相对稳定",
      "D. 维持体温的相对恒定"
    ],
    answer: 1,
    explanation: "正反馈使生理过程不断加强直至完成（如排尿反射、分娩过程、血液凝固、动作电位去极化）。负反馈才是维持内环境稳态的主要方式。正、负反馈的作用容易搞反。"
  },

  // ---- 第2章 细胞的基本功能 ----
  {
    id: "phys-003", subject: "physiology", chapter: "细胞的基本功能", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "神经-肌接头处的神经递质是？",
    options: ["A. 去甲肾上腺素", "B. 多巴胺", "C. 乙酰胆碱", "D. 5-羟色胺"],
    answer: 2,
    explanation: "神经-肌接头（运动终板）释放的神经递质是乙酰胆碱（ACh），与终板膜上N₂受体（烟碱型受体）结合。而自主神经节前纤维也释放ACh，但效应不同。"
  },
  {
    id: "phys-004", subject: "physiology", chapter: "细胞的基本功能", type: "multi", difficulty: 2,
    trap: "absolute",
    question: "关于钠钾泵（Na⁺-K⁺-ATP酶）的正确描述有？（多选）",
    options: [
      "A. 每分解一分子ATP，泵出3个Na⁺，泵入2个K⁺",
      "B. 所有细胞膜上均有钠钾泵",
      "C. 钠钾泵的活动需要消耗能量",
      "D. 钠钾泵维持细胞内高K⁺、细胞外高Na⁺的分布"
    ],
    answer: [0, 1, 2, 3],
    explanation: "钠钾泵（Na⁺-K⁺-ATP酶）广泛存在于细胞膜上，每分解1分子ATP可将3个Na⁺泵出细胞、2个K⁺泵入细胞，维持胞内高钾胞外高钠的不均匀离子分布。"
  },
  {
    id: "phys-005", subject: "physiology", chapter: "细胞的基本功能", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "静息电位形成的主要原因是K⁺内流。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "静息电位主要是K⁺外流形成的（而非内流）。细胞膜在静息时对K⁺通透性高，K⁺顺浓度梯度外流，使膜内带负电。不要把K⁺外流（静息电位）和Na⁺内流（动作电位去极化）搞混。"
  },

  // ---- 第3章 血液 ----
  {
    id: "phys-006", subject: "physiology", chapter: "血液", type: "single", difficulty: 1,
    trap: "clinical",
    question: "ABO血型系统的分型依据是红细胞膜上所含的？",
    options: ["A. 血清中的抗体（凝集素）", "B. 红细胞膜上的抗原（凝集原）", "C. 血浆蛋白的种类", "D. 血红蛋白的类型"],
    answer: 1,
    explanation: "ABO血型是根据红细胞膜上所含凝集原（抗原）的种类来分型的：A型有A抗原，B型有B抗原，AB型有A和B抗原，O型无A无B抗原。注意分型依据是膜上的抗原，而非血清中的抗体。"
  },
  {
    id: "phys-007", subject: "physiology", chapter: "血液", type: "single", difficulty: 1,
    trap: "absolute",
    question: "关于输血原则，下列说法正确的是？",
    options: [
      "A. 任何情况下均可输全血",
      "B. 必须保证供血者红细胞不被受血者血清中的抗体所凝集",
      "C. 任何情况下O型血都可以输给其他任何血型者",
      "D. 输血时可以不进行交叉配血试验"
    ],
    answer: 1,
    explanation: "输血最基本的原则是供血者的红细胞不被受血者血清中的抗体凝集。O型血虽被称为"万能供血者"，但并非绝对——O型血浆中的抗A抗B抗体在大量输血时也会引起受血者红细胞的凝集反应。"
  },
  {
    id: "phys-008", subject: "physiology", chapter: "血液", type: "judge", difficulty: 2,
    trap: "adjacent",
    question: "血浆和血清的区别在于血浆中含有纤维蛋白原，而血清中不含。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "血浆=血清+纤维蛋白原（及其他凝血因子）。血液凝固后析出的液体为血清，已去除了纤维蛋白原。血浆是加了抗凝剂后分离出的液体，仍含有纤维蛋白原。"
  },

  // ---- 第4章 血液循环 ----
  {
    id: "phys-009", subject: "physiology", chapter: "血液循环", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "正常心脏的起搏点是？",
    options: ["A. 房室结", "B. 窦房结", "C. 房室束", "D. 浦肯野纤维"],
    answer: 1,
    explanation: "窦房结是正常心脏的起搏点（自律性最高，约60~100次/分），形成窦性心律。房室结自律性次之（约40~60次/分），浦肯野纤维最低（约20~40次/分）。这三者的自律性高低顺序是常考点。"
  },
  {
    id: "phys-010", subject: "physiology", chapter: "血液循环", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "心输出量等于？",
    options: ["A. 每搏输出量 × 心率", "B. 每搏输出量 ÷ 心率", "C. 收缩压 - 舒张压", "D. 收缩压 + 舒张压"],
    answer: 0,
    explanation: "心输出量（每分输出量）= 每搏输出量 × 心率，正常成人静息时约4.5~6L/min。影响心输出量的因素就是影响每搏输出量（前负荷、后负荷、心肌收缩力）和心率的因素。"
  },
  {
    id: "phys-011", subject: "physiology", chapter: "血液循环", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "交感神经兴奋对心血管系统的影响是？",
    options: ["A. 心率减慢，心肌收缩力减弱", "B. 心率加快，心肌收缩力增强", "C. 心率加快，心肌收缩力减弱", "D. 心率减慢，心肌收缩力增强"],
    answer: 1,
    explanation: "交感神经兴奋使心率加快、心肌收缩力增强、心输出量增加——对应"战斗或逃跑"反应。副交感神经（迷走神经）兴奋则相反：心率减慢、心肌收缩力减弱。交感=兴奋、副交感=抑制，方向不要搞反！"
  },
  {
    id: "phys-012", subject: "physiology", chapter: "血液循环", type: "multi", difficulty: 2,
    trap: "clinical",
    question: "影响动脉血压的因素包括？（多选）",
    options: ["A. 每搏输出量", "B. 心率", "C. 外周阻力", "D. 主动脉和大动脉的弹性储器作用"],
    answer: [0, 1, 2, 3],
    explanation: "影响动脉血压的五大因素：每搏输出量（主要影响收缩压）、心率、外周阻力（主要影响舒张压）、主动脉和大动脉的弹性储器作用（缓冲血压波动）、循环血量与血管容量的比例。临床高血压的发生常与外周阻力增加有关。"
  },
  {
    id: "phys-013", subject: "physiology", chapter: "血液循环", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "组织液生成的有效滤过压 = （毛细血管血压 + 组织液胶体渗透压） - （血浆胶体渗透压 + 组织液静水压）。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "有效滤过压 =（毛细血管血压+组织液胶体渗透压）-（血浆胶体渗透压+组织液静水压）。正值代表滤过（液体出毛细血管），负值代表重吸收。公式中各项符号的正负关系不可搞错。"
  },

  // ---- 第5章 呼吸 ----
  {
    id: "phys-014", subject: "physiology", chapter: "呼吸", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "肺通气的直接动力是？",
    options: [
      "A. 呼吸肌的收缩和舒张",
      "B. 肺内压与大气压之间的压力差",
      "C. 胸膜腔负压",
      "D. 肺泡表面活性物质"
    ],
    answer: 1,
    explanation: "肺通气的直接动力是肺内压与大气压之间的压力差。呼吸肌收缩舒张是原动力（根本动力），胸膜腔负压是维持肺扩张的条件。直接动力≠原动力，这是考试的经典考点。"
  },
  {
    id: "phys-015", subject: "physiology", chapter: "呼吸", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "关于胸膜腔负压的生理意义，错误的是？",
    options: [
      "A. 维持肺的扩张状态",
      "B. 促进静脉血和淋巴液回流",
      "C. 促进呼气时气体呼出",
      "D. 有利于肺通气的进行"
    ],
    answer: 2,
    explanation: "胸膜腔负压的意义：①维持肺的扩张状态②有利于肺通气③促进静脉血和淋巴液回流。呼气（平静呼气）是被动过程，依靠肺弹性回缩力，不是胸膜腔负压促进的。"
  },
  {
    id: "phys-016", subject: "physiology", chapter: "呼吸", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "调节呼吸运动最重要的化学因素是？",
    options: ["A. O₂分压", "B. CO₂分压", "C. H⁺浓度", "D. 乳酸浓度"],
    answer: 1,
    explanation: "CO₂是调节呼吸运动最重要、最敏感的化学因素。CO₂通过刺激中枢化学感受器（主要）和外周化学感受器来调节呼吸。注意：CO₂是最重要的，低O₂只有在严重时才明显刺激呼吸。"
  },
  {
    id: "phys-017", subject: "physiology", chapter: "呼吸", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "吸气时，膈肌收缩下降，肋间外肌收缩使肋骨上提，胸廓容积缩小。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "吸气时胸廓容积增大（而非缩小）——膈肌收缩下降使胸腔上下径增大，肋间外肌收缩使肋骨上提、胸骨前移使胸腔前后径和左右径增大。吸气=容积增大，呼气=容积缩小，不可搞反。"
  },

  // ---- 第6章 消化和吸收 ----
  {
    id: "phys-018", subject: "physiology", chapter: "消化和吸收", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "胃液中起主要消化作用的成分是？",
    options: ["A. 盐酸", "B. 胃蛋白酶原", "C. 内因子", "D. 黏液"],
    answer: 1,
    explanation: "胃蛋白酶原在盐酸激活下变成胃蛋白酶，是胃液中唯一能消化蛋白质的酶。盐酸的作用是激活胃蛋白酶原、提供酸性环境、杀菌等，但其本身不直接消化食物。盐酸与胃蛋白酶的作用常被混淆。"
  },
  {
    id: "phys-019", subject: "physiology", chapter: "消化和吸收", type: "single", difficulty: 1,
    trap: "clinical",
    question: "营养物质吸收最主要的部位是？",
    options: ["A. 胃", "B. 十二指肠", "C. 空肠和回肠（小肠）", "D. 大肠"],
    answer: 2,
    explanation: "小肠（尤其是空肠）是营养物质吸收的最主要部位，因为小肠有环形皱襞、绒毛和微绒毛，吸收面积巨大（约200~250m²）。胃主要吸收酒精和少量水分，大肠主要吸收水分和电解质。"
  },
  {
    id: "phys-020", subject: "physiology", chapter: "消化和吸收", type: "judge", difficulty: 2,
    trap: "spatial_swap",
    question: "副交感神经兴奋可促进胃肠运动和消化液分泌，交感神经兴奋则抑制。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "副交感神经（迷走神经）兴奋→促进胃肠蠕动、促进消化腺分泌；交感神经兴奋→抑制胃肠蠕动、抑制消化腺分泌。与心血管系统一样遵循"交感=应激/抑制消化，副交感=休息/促进消化"的规律。"
  },

  // ---- 第7章 能量代谢和体温 ----
  {
    id: "phys-021", subject: "physiology", chapter: "能量代谢和体温", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "基础代谢率测定的条件不包括？",
    options: [
      "A. 清晨、清醒、静卧",
      "B. 室温18~25℃",
      "C. 禁食12~14小时（空腹）",
      "D. 运动后即刻测定"
    ],
    answer: 3,
    explanation: "基础代谢率（BMR）测定条件：清晨清醒静卧、室温适宜（18~25℃）、空腹（禁食12~14h）、精神安宁。运动后代谢率升高，不符合"基础"状态。"
  },
  {
    id: "phys-022", subject: "physiology", chapter: "能量代谢和体温", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "人体在安静状态下，最主要的散热方式是？",
    options: ["A. 辐射散热", "B. 传导散热", "C. 对流散热", "D. 蒸发散热"],
    answer: 0,
    explanation: "安静状态下，辐射散热约占总散热量的60%（最主要）。当环境温度等于或高于皮肤温度时，蒸发散热成为唯一有效的散热方式。不同条件下的主要散热方式是不同的。"
  },
  {
    id: "phys-023", subject: "physiology", chapter: "能量代谢和体温", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "人体各部位的体温完全相同，不存在差异。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "人体各部位体温存在差异：体核温度（核心温度）较高且相对稳定（约37℃），体表温度较低且易受环境影响。直肠温度最高（约36.9~37.9℃），腋窝温度最低（约36.0~37.0℃）。"
  },

  // ---- 第8章 尿的生成与排放 ----
  {
    id: "phys-024", subject: "physiology", chapter: "尿的生成与排放", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "肾小球滤过率是指？",
    options: [
      "A. 单位时间内两肾生成的超滤液总量",
      "B. 单位时间内单侧肾生成的超滤液量",
      "C. 单位时间内排出的终尿量",
      "D. 肾小管每分钟重吸收的液体量"
    ],
    answer: 0,
    explanation: "肾小球滤过率（GFR）指单位时间（每分钟）内两肾生成的超滤液量，正常成人约125ml/min。注意区分：GFR（超滤液生成量）≠尿量（终尿排出量），99%的超滤液被重吸收了。"
  },
  {
    id: "phys-025", subject: "physiology", chapter: "尿的生成与排放", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "抗利尿激素（ADH）的主要生理作用是？",
    options: [
      "A. 促进远曲小管和集合管对Na⁺的重吸收",
      "B. 促进远曲小管和集合管对水的通透性增加，促进水重吸收",
      "C. 促进K⁺的分泌",
      "D. 抑制肾小管的重吸收"
    ],
    answer: 1,
    explanation: "抗利尿激素（ADH）增加远曲小管和集合管对水的通透性，促进水重吸收，使尿量减少。而醛固酮的作用是保Na⁺、排K⁺。ADH（调节水）和醛固酮（调节Na⁺/K⁺）的作用容易混淆。"
  },
  {
    id: "phys-026", subject: "physiology", chapter: "尿的生成与排放", type: "single", difficulty: 2,
    trap: "clinical",
    question: "糖尿病患者多尿的机制是？",
    options: [
      "A. 水利尿", "B. 渗透性利尿",
      "C. 抗利尿激素分泌减少", "D. 醛固酮分泌增多"
    ],
    answer: 1,
    explanation: "糖尿病血糖超过肾糖阈（约10mmol/L），原尿中葡萄糖浓度过高，超过肾小管重吸收能力，未被重吸收的葡萄糖提高了小管液渗透压，阻碍水重吸收，引起渗透性利尿。水利尿是大量饮水后ADH分泌减少所致，机制不同。"
  },
  {
    id: "phys-027", subject: "physiology", chapter: "尿的生成与排放", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "所有物质均可自由通过肾小球滤过屏障。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "滤过屏障具有选择通透性——水和小分子溶质（电解质、葡萄糖等）可自由通过；大分子蛋白质（分子量>70kDa）基本不能通过；血细胞完全不能通过。正常尿液中不应出现蛋白质和血细胞。"
  },

  // ---- 第9章 神经系统 ----
  {
    id: "phys-028", subject: "physiology", chapter: "神经系统", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "特异性投射系统的主要功能是？",
    options: [
      "A. 维持大脑皮质的觉醒状态",
      "B. 引起特定的感觉并激发大脑皮质发出传出冲动",
      "C. 调节肌张力",
      "D. 调节内脏活动"
    ],
    answer: 1,
    explanation: "特异性投射系统→引起特定感觉、激发皮质传出冲动（点对点投射）。非特异性投射系统→维持大脑皮质觉醒状态。两者功能容易混淆：特异=感觉，非特异=觉醒。"
  },
  {
    id: "phys-029", subject: "physiology", chapter: "神经系统", type: "single", difficulty: 2,
    trap: "clinical",
    question: "心绞痛时，牵涉痛常出现的部位是？",
    options: ["A. 左上肢尺侧（左臂内侧）", "B. 右肩部", "C. 脐周围", "D. 腰部"],
    answer: 0,
    explanation: "心绞痛牵涉痛常在左臂内侧（尺侧）、左肩、心前区。不同内脏牵涉痛的部位：阑尾炎→脐周/右下腹；胆囊炎→右肩；肾结石→腰/腹股沟。牵涉痛的部位对应是临床常见考点。"
  },
  {
    id: "phys-030", subject: "physiology", chapter: "神经系统", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "交感神经节后纤维释放的神经递质全部是去甲肾上腺素。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "大部分交感神经节后纤维释放去甲肾上腺素（肾上腺素能纤维），但支配汗腺和骨骼肌血管的交感神经节后纤维释放乙酰胆碱（胆碱能纤维）。"全部"是绝对化表述，存在例外。"
  },

  // ---- 第10章 感觉器官 ----
  {
    id: "phys-031", subject: "physiology", chapter: "感觉器官", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "眼的调节过程中，看近物时晶状体的变化是？",
    options: ["A. 晶状体变扁平，折光力减弱", "B. 晶状体变凸，折光力增强", "C. 晶状体不变，瞳孔缩小", "D. 晶状体不变，眼球会聚"],
    answer: 1,
    explanation: "看近物时：晶状体变凸（折光力增强）、瞳孔缩小（减少球面像差和色像差）、双眼会聚（辐辏反射）——三者合称"近反射三联动"。看远物时则相反（晶状体变扁）。近视和远视的调节方向容易搞反。"
  },
  {
    id: "phys-032", subject: "physiology", chapter: "感觉器官", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "近视眼矫正应佩戴？",
    options: ["A. 凸透镜", "B. 凹透镜", "C. 柱面镜", "D. 平面镜"],
    answer: 1,
    explanation: "近视（眼球过长，像落在视网膜前）→佩戴凹透镜使光线先发散再经晶状体聚焦到视网膜。远视→佩戴凸透镜。凹透镜与凸透镜的作用方向容易搞反——记住"近凹远凸"。"
  },

  // ---- 第11章 内分泌 ----
  {
    id: "phys-033", subject: "physiology", chapter: "内分泌", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "甲状腺激素的生理作用不包括？",
    options: [
      "A. 促进生长发育（尤其脑和骨骼）",
      "B. 提高基础代谢率，产热效应",
      "C. 降低血糖浓度",
      "D. 增强心肌收缩力，加快心率"
    ],
    answer: 2,
    explanation: "甲状腺激素的作用包括：促进生长发育、产热效应（提高BMR）、对心血管的正性作用（增强心肌收缩力、加快心率）等。降低血糖是胰岛素的作用，甲状腺激素对糖代谢的影响是双向的（大剂量升血糖）。"
  },
  {
    id: "phys-034", subject: "physiology", chapter: "内分泌", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "胰岛素降低血糖的机制不包括？",
    options: [
      "A. 促进葡萄糖进入细胞",
      "B. 促进糖原合成",
      "C. 促进糖异生",
      "D. 抑制糖原分解"
    ],
    answer: 2,
    explanation: "胰岛素降血糖三大途径：促进葡萄糖进入细胞（氧化利用）、促进糖原合成（肝脏和肌肉）、抑制糖原分解和糖异生。促进糖异生的是胰高血糖素（升血糖），胰岛素是抑制糖异生的。这两个激素的作用方向容易搞反。"
  },
  {
    id: "phys-035", subject: "physiology", chapter: "内分泌", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "生长激素分泌过多，在幼年时可导致肢端肥大症。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "生长激素分泌过多：幼年→巨人症，成年→肢端肥大症。题目把"幼年"和"成年"的后果说反了。幼年骨骺未闭合，过度生长导致巨人症；成年骨骺已闭合，骨变粗导致肢端肥大症。"
  },


  // ========================
  // 药物学基础 (pharmacology)
  // ========================

  // ---- 第1章 药物学基础概论 ----
  {
    id: "phar-001", subject: "pharmacology", chapter: "药物学基础概论", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "药物作用的两重性是指？",
    options: [
      "A. 兴奋作用和抑制作用",
      "B. 治疗作用和不良反应",
      "C. 局部作用和全身作用",
      "D. 直接作用和间接作用"
    ],
    answer: 1,
    explanation: "药物作用的两重性指治疗作用（防治效果）和不良反应（非预期的有害反应）的双重属性，是药物学的核心概念。注意不要与"兴奋/抑制"或"局部/全身"等分类混淆。"
  },
  {
    id: "phar-002", subject: "pharmacology", chapter: "药物学基础概论", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "首关消除（首过消除）主要发生在？",
    options: ["A. 肾脏", "B. 肝脏", "C. 肺脏", "D. 心脏"],
    answer: 1,
    explanation: "首关消除指口服药物经胃肠道吸收后，经门静脉进入肝脏，在肝脏被代谢灭活，使进入体循环的药量减少的现象。肝脏是主要发生的器官，不是肾脏。"
  },
  {
    id: "phar-003", subject: "pharmacology", chapter: "药物学基础概论", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "药物的不良反应在任何剂量下均不会发生。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "不良反应可以在任何剂量发生，甚至在治疗剂量下也可发生（如过敏反应与剂量无关）。"均"是绝对化陷阱——药物的不良反应在治疗剂量时就可能出现。"
  },

  // ---- 第2章 传出神经系统药 ----
  {
    id: "phar-004", subject: "pharmacology", chapter: "传出神经系统药", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "阿托品对眼睛的作用是？",
    options: ["A. 缩瞳、降低眼内压、调节痉挛", "B. 扩瞳、升高眼内压、调节麻痹", "C. 缩瞳、升高眼内压、调节麻痹", "D. 扩瞳、降低眼内压、调节痉挛"],
    answer: 1,
    explanation: "阿托品（M受体阻断药）→扩瞳（瞳孔括约肌松弛）、升高眼内压（房水回流受阻）、调节麻痹（睫状肌松弛）。毛果芸香碱（M受体激动药）作用恰好相反：缩瞳、降眼压、调节痉挛。阻断药和激动药的效果完全相反，容易搞混。"
  },
  {
    id: "phar-005", subject: "pharmacology", chapter: "传出神经系统药", type: "single", difficulty: 2,
    trap: "clinical",
    question: "有机磷农药中毒时，最关键的抢救药物是？",
    options: ["A. 阿托品 + 氯解磷定", "B. 单独使用阿托品", "C. 单独使用解磷定", "D. 毛果芸香碱"],
    answer: 0,
    explanation: "有机磷中毒（抑制胆碱酯酶→ACh蓄积）抢救：阿托品（M受体阻断，对抗M样症状）+ 解磷定（胆碱酯酶复活药，恢复酶活性）。两者联用很重要——单用阿托品只能对抗症状不能恢复酶活性。"
  },
  {
    id: "phar-006", subject: "pharmacology", chapter: "传出神经系统药", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "肾上腺素对心血管的作用，正确的是？",
    options: [
      "A. 激动α受体→血管扩张",
      "B. 激动β₁受体→心肌收缩力增强、心率加快",
      "C. 激动α受体→血管收缩，激动β₂受体→血管收缩",
      "D. 整体表现为血压降低"
    ],
    answer: 1,
    explanation: "肾上腺素激动α受体引起血管收缩（皮肤黏膜），激动β₂受体引起血管舒张（骨骼肌、冠脉），激动β₁受体使心肌收缩增强、心率加快。注意α（缩血管）和β₂（舒血管）受体分布在不同血管，效果不同，勿混淆。"
  },
  {
    id: "phar-007", subject: "pharmacology", chapter: "传出神经系统药", type: "multi", difficulty: 2,
    trap: "clinical",
    question: "普萘洛尔（心得安）的临床应用包括？（多选）",
    options: ["A. 高血压", "B. 心绞痛", "C. 支气管哮喘", "D. 快速型心律失常"],
    answer: [0, 1, 3],
    explanation: "普萘洛尔（β受体阻断药）用于高血压、心绞痛、快速心律失常、甲亢等。但禁用于支气管哮喘——阻断β₂受体可使支气管平滑肌收缩，诱发或加重哮喘。适应证和禁忌证的区分是临床重要考点。"
  },

  // ---- 第3章 局部麻醉药 ----
  {
    id: "phar-008", subject: "pharmacology", chapter: "局部麻醉药", type: "single", difficulty: 1,
    trap: "clinical",
    question: "临床最常使用的局麻药是？",
    options: ["A. 普鲁卡因", "B. 利多卡因", "C. 丁卡因", "D. 布比卡因"],
    answer: 1,
    explanation: "利多卡因是目前临床最常用的局麻药，穿透力强、起效快、作用时间适中，可用于各种局麻方法。普鲁卡因因易过敏现已较少使用，丁卡因毒性大仅用于表面麻醉。"
  },
  {
    id: "phar-009", subject: "pharmacology", chapter: "局部麻醉药", type: "judge", difficulty: 1,
    trap: "adjacent",
    question: "丁卡因因穿透力强，常用于浸润麻醉。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "丁卡因穿透力强、作用持久，但因毒性大（比普鲁卡因大10倍），仅用于表面麻醉（眼科、耳鼻喉科），不用于浸润麻醉和阻滞麻醉。各种局麻药的适用范围差异是常考内容。"
  },

  // ---- 第4章 中枢神经系统药 ----
  {
    id: "phar-010", subject: "pharmacology", chapter: "中枢神经系统药", type: "single", difficulty: 1,
    trap: "clinical",
    question: "地西泮（安定）的药理作用不包括？",
    options: ["A. 抗焦虑", "B. 镇静催眠", "C. 镇痛", "D. 抗惊厥和中枢性肌松"],
    answer: 2,
    explanation: "地西泮（苯二氮䓬类）有抗焦虑、镇静催眠、抗惊厥、中枢性肌松四大作用，但无镇痛作用。需要镇痛时需使用阿片类药物。镇静催眠药≠镇痛药，两类药物常被混淆。"
  },
  {
    id: "phar-011", subject: "pharmacology", chapter: "中枢神经系统药", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "吗啡的严重不良反应不包括？",
    options: ["A. 呼吸抑制", "B. 成瘾性（依赖性）", "C. 升高血压", "D. 便秘"],
    answer: 2,
    explanation: "吗啡主要不良反应：呼吸抑制（致死主因）、成瘾性、便秘、恶心呕吐、排尿困难、胆道痉挛。吗啡对血压的影响是引起体位性低血压（扩张血管），而非升高血压。"
  },
  {
    id: "phar-012", subject: "pharmacology", chapter: "中枢神经系统药", type: "single", difficulty: 1,
    trap: "absolute",
    question: "阿司匹林的不良反应中，最常见的胃肠道反应的原因是？",
    options: [
      "A. 直接刺激胃黏膜 + 抑制前列腺素合成（降低胃黏膜保护）",
      "B. 仅由药物颗粒直接刺激胃黏膜",
      "C. 引起胃酸分泌绝对增多",
      "D. 仅由抑制凝血功能引起"
    ],
    answer: 0,
    explanation: "阿司匹林胃肠道反应机制：①直接刺激胃黏膜②抑制COX→减少前列腺素合成→胃黏膜保护作用减弱。双重机制共同导致，不是单一因素。"
  },
  {
    id: "phar-013", subject: "pharmacology", chapter: "中枢神经系统药", type: "judge", difficulty: 2,
    trap: "adjacent",
    question: "苯妥英钠是治疗癫痫大发作（全面性强直-阵挛发作）的首选药之一。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "苯妥英钠对强直-阵挛发作（大发作）和部分性发作有效，是常用的一线药物。但失神发作（小发作）首选乙琥胺。不同癫痫类型用药不同。"
  },

  // ---- 第5章 利尿药与脱水药 ----
  {
    id: "phar-014", subject: "pharmacology", chapter: "利尿药与脱水药", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "呋塞米（速尿）的主要作用部位是？",
    options: [
      "A. 近曲小管",
      "B. 髓袢升支粗段",
      "C. 远曲小管",
      "D. 集合管"
    ],
    answer: 1,
    explanation: "呋塞米属于袢利尿药（高效利尿药），作用于髓袢升支粗段，抑制Na⁺-K⁺-2Cl⁻协同转运体。注意区分：噻嗪类（中效）作用于远曲小管，螺内酯（低效）作用于集合管。"
  },
  {
    id: "phar-015", subject: "pharmacology", chapter: "利尿药与脱水药", type: "single", difficulty: 2,
    trap: "clinical",
    question: "脑水肿患者降低颅内压，首选？",
    options: ["A. 呋塞米", "B. 氢氯噻嗪", "C. 甘露醇", "D. 螺内酯"],
    answer: 2,
    explanation: "甘露醇（脱水药）静脉给药后提高血浆渗透压，使脑组织中水分进入血管，降低颅内压，是脑水肿首选。呋塞米也可用于脑水肿但非首选。脱水药和利尿药的作用机制不同。"
  },

  // ---- 第6章 心血管系统药 ----
  {
    id: "phar-016", subject: "pharmacology", chapter: "心血管系统药", type: "single", difficulty: 1,
    trap: "clinical",
    question: "硝酸甘油治疗心绞痛的主要机制是？",
    options: [
      "A. 扩张冠状动脉，增加心肌供氧",
      "B. 扩张外周血管，降低心脏前、后负荷，减少心肌耗氧",
      "C. 减慢心率，减少心肌耗氧",
      "D. 增强心肌收缩力，增加心输出量"
    ],
    answer: 1,
    explanation: "硝酸甘油（硝酸酯类）主要通过扩张外周静脉（降低前负荷）和动脉（降低后负荷）减少心肌耗氧量来治疗心绞痛，扩张冠脉是次要机制。主要机制是"减耗"而非"增供"。"
  },
  {
    id: "phar-017", subject: "pharmacology", chapter: "心血管系统药", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "强心苷类（如地高辛）治疗心衰的药理作用基础是？",
    options: [
      "A. 抑制Na⁺-K⁺-ATP酶，增加心肌细胞内Ca²⁺浓度",
      "B. 激动β₁受体，增强心肌收缩力",
      "C. 阻断Ca²⁺通道，减少Ca²⁺内流",
      "D. 扩张血管，降低心脏后负荷"
    ],
    answer: 0,
    explanation: "强心苷抑制心肌细胞膜Na⁺-K⁺-ATP酶→胞内Na⁺升高→Na⁺-Ca²⁺交换增加→胞内Ca²⁺升高→心肌收缩力增强。注意：作用机制是抑制钠钾泵导致钙增加（正性肌力），不是直接增加钙通道。"
  },
  {
    id: "phar-018", subject: "pharmacology", chapter: "心血管系统药", type: "multi", difficulty: 2,
    trap: "clinical",
    question: "卡托普利（ACEI类）的临床应用包括？（多选）",
    options: ["A. 高血压", "B. 充血性心力衰竭", "C. 支气管哮喘", "D. 糖尿病肾病"],
    answer: [0, 1, 3],
    explanation: "ACEI（血管紧张素转换酶抑制剂）用于高血压、心衰、糖尿病肾病（减少蛋白尿、延缓肾功能恶化）。不良反应包括干咳和血管神经性水肿，禁用于双侧肾动脉狭窄。与哮喘无关。"
  },

  // ---- 第7章 血液和造血系统药 ----
  {
    id: "phar-019", subject: "pharmacology", chapter: "血液和造血系统药", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "肝素的抗凝血作用机制是？",
    options: [
      "A. 抑制凝血因子合成",
      "B. 激活抗凝血酶Ⅲ（AT-Ⅲ），加速凝血因子灭活",
      "C. 直接溶解纤维蛋白",
      "D. 抑制血小板聚集"
    ],
    answer: 1,
    explanation: "肝素通过激活抗凝血酶Ⅲ（AT-Ⅲ），加速凝血酶（Ⅱa）和Ⅹa等凝血因子的灭活而抗凝血。注意肝素在体内外均有效，华法林仅体内有效（抑制凝血因子合成）。"
  },
  {
    id: "phar-020", subject: "pharmacology", chapter: "血液和造血系统药", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "缺铁性贫血的首选药物是？",
    options: ["A. 叶酸", "B. 维生素B₁₂", "C. 硫酸亚铁（铁剂）", "D. 促红细胞生成素（EPO）"],
    answer: 2,
    explanation: "缺铁性贫血→补充铁剂（硫酸亚铁等）。巨幼细胞性贫血→叶酸+维生素B₁₂。不同类型贫血的病因和用药不同：缺铁补铁，缺叶酸补叶酸。"
  },
  {
    id: "phar-021", subject: "pharmacology", chapter: "血液和造血系统药", type: "judge", difficulty: 1,
    trap: "spatial_swap",
    question: "维生素K是促凝血药，通过促进凝血因子Ⅱ、Ⅶ、Ⅸ、Ⅹ的合成来发挥作用。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "维生素K促进肝脏合成凝血因子Ⅱ（凝血酶原）、Ⅶ、Ⅸ、Ⅹ，这些凝血因子均依赖维生素K才能合成。维生素K用于缺乏症（梗阻性黄疸、新生儿出血等）及华法林过量解救。"
  },

  // ---- 第8~9章 抗过敏药 / 子宫平滑肌药 ----
  {
    id: "phar-022", subject: "pharmacology", chapter: "抗过敏药", type: "single", difficulty: 1,
    trap: "clinical",
    question: "苯海拉明属于哪类抗过敏药？",
    options: ["A. H₁受体阻断药", "B. H₂受体阻断药", "C. 钙盐类", "D. 糖皮质激素类"],
    answer: 0,
    explanation: "苯海拉明为H₁受体阻断药（第一代抗组胺药），用于荨麻疹、过敏性鼻炎等。H₂受体阻断药（如雷尼替丁）用于抑制胃酸分泌。H₁和H₂的应用完全不同。"
  },
  {
    id: "phar-023", subject: "pharmacology", chapter: "子宫平滑肌兴奋药与抑制药", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "缩宫素（催产素）的临床应用不包括？",
    options: ["A. 催产和引产", "B. 产后出血止血", "C. 产后子宫复旧", "D. 妊娠晚期常规保胎"],
    answer: 3,
    explanation: "缩宫素促进子宫收缩，用于催产、引产、产后止血和子宫复旧，不能用于保胎（兴奋子宫平滑肌）。用于保胎的是子宫平滑肌抑制药（如利托君），两类药物作用恰好相反。"
  },

  // ---- 第10~11章 呼吸系统药 / 消化系统药 ----
  {
    id: "phar-024", subject: "pharmacology", chapter: "呼吸系统药", type: "single", difficulty: 1,
    trap: "clinical",
    question: "沙丁胺醇（舒喘灵）治疗支气管哮喘的机制是？",
    options: [
      "A. 激动β₂受体→支气管平滑肌舒张",
      "B. 阻断M受体→支气管平滑肌舒张",
      "C. 抑制炎症反应",
      "D. 直接溶解痰液"
    ],
    answer: 0,
    explanation: "沙丁胺醇选择性激动支气管平滑肌上的β₂受体，使平滑肌舒张→支气管扩张→缓解哮喘。注意区分：β₂激动药（沙丁胺醇）用于哮喘，而β阻断药（普萘洛尔）可诱发哮喘，作用恰好相反。"
  },
  {
    id: "phar-025", subject: "pharmacology", chapter: "消化系统药", type: "multi", difficulty: 2,
    trap: "clinical",
    question: "治疗消化性溃疡的药物包括？（多选）",
    options: [
      "A. 奥美拉唑（质子泵抑制剂，抑制胃酸分泌）",
      "B. 枸橼酸铋钾（胃黏膜保护剂）",
      "C. 阿莫西林（根除幽门螺杆菌）",
      "D. 地西泮（镇静催眠药）"
    ],
    answer: [0, 1, 2],
    explanation: "消化性溃疡治疗策略：①抑制胃酸（PPI/H₂阻断药）②保护胃黏膜（铋剂/硫糖铝）③根除Hp（抗生素组合）。地西泮为镇静催眠药，与溃疡治疗无关。"
  },

  // ---- 第12章 激素类药 ----
  {
    id: "phar-026", subject: "pharmacology", chapter: "激素类药", type: "single", difficulty: 1,
    trap: "spatial_swap",
    question: "糖皮质激素的药理作用不包括？",
    options: [
      "A. 抗炎作用",
      "B. 免疫抑制作用",
      "C. 抗毒素作用（提高机体对毒素的耐受性）",
      "D. 升高血糖作用（促进糖原合成）"
    ],
    answer: 3,
    explanation: "糖皮质激素确实升高血糖——但机制是促进糖异生、抑制葡萄糖利用（使血糖升高），而非促进糖原合成（这是胰岛素的作用）。糖皮质激素对代谢的影响是：升血糖、促进蛋白质分解、脂肪重新分布。"
  },
  {
    id: "phar-027", subject: "pharmacology", chapter: "激素类药", type: "single", difficulty: 2,
    trap: "clinical",
    question: "长期使用糖皮质激素突然停药可能出现？",
    options: [
      "A. 医源性肾上腺皮质功能不全（肾上腺危象）",
      "B. 甲状腺功能亢进",
      "C. 高钾血症",
      "D. 血糖降低"
    ],
    answer: 0,
    explanation: "长期使用糖皮质激素→负反馈抑制垂体ACTH分泌→肾上腺皮质萎缩→突然停药导致肾上腺皮质功能不全。必须逐渐减量停药，不可骤停。这是糖皮质激素临床应用的重要原则。"
  },
  {
    id: "phar-028", subject: "pharmacology", chapter: "激素类药", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "治疗1型糖尿病的药物是？",
    options: ["A. 二甲双胍", "B. 格列本脲", "C. 胰岛素", "D. 阿卡波糖"],
    answer: 2,
    explanation: "1型糖尿病（胰岛素绝对缺乏）→必须用胰岛素。2型糖尿病→可口服降糖药（二甲双胍、磺脲类等）。1型（胰岛素依赖）vs 2型（非胰岛素依赖）的用药策略是考试重点。"
  },

  // ---- 第13章 抗微生物药 ----
  {
    id: "phar-029", subject: "pharmacology", chapter: "抗微生物药", type: "single", difficulty: 1,
    trap: "absolute",
    question: "青霉素G的抗菌机制是？",
    options: [
      "A. 抑制细菌细胞壁的合成（抑制转肽酶）",
      "B. 抑制细菌蛋白质合成",
      "C. 抑制细菌DNA复制",
      "D. 破坏细菌细胞膜"
    ],
    answer: 0,
    explanation: "青霉素G（β-内酰胺类）通过抑制细菌细胞壁合成（抑制转肽酶→阻碍肽聚糖交联）来杀菌，对已合成的细胞壁无作用，故对静止期细菌效果差。主要抗G⁺菌。"
  },
  {
    id: "phar-030", subject: "pharmacology", chapter: "抗微生物药", type: "single", difficulty: 2,
    trap: "clinical",
    question: "青霉素G最严重的不良反应是？",
    options: ["A. 胃肠道反应", "B. 过敏性休克", "C. 肾毒性", "D. 肝损伤"],
    answer: 1,
    explanation: "青霉素G最严重的不良反应是过敏性休克（Ⅰ型超敏反应），发生率虽低但可致死，使用前必须做皮试。青霉素类之间有完全交叉过敏。胃肠道反应、赫氏反应等也是不良反应但不致命。"
  },
  {
    id: "phar-031", subject: "pharmacology", chapter: "抗微生物药", type: "multi", difficulty: 2,
    trap: "adjacent",
    question: "属于大环内酯类抗生素的有？（多选）",
    options: ["A. 红霉素", "B. 阿奇霉素", "C. 庆大霉素", "D. 罗红霉素"],
    answer: [0, 1, 3],
    explanation: "红霉素、阿奇霉素、罗红霉素、克拉霉素属于大环内酯类。庆大霉素属于氨基糖苷类。大环内酯类与氨基糖苷类的分类归属容易混淆。抗生素分类是药物学基础的重要知识。"
  },
  {
    id: "phar-032", subject: "pharmacology", chapter: "抗微生物药", type: "single", difficulty: 2,
    trap: "clinical",
    question: "异烟肼（INH）最突出的不良反应是？",
    options: ["A. 耳毒性", "B. 周围神经炎（与维生素B₆缺乏有关）", "C. 肾毒性", "D. 心脏毒性"],
    answer: 1,
    explanation: "异烟肼（抗结核一线药）主要不良反应是周围神经炎（机制：异烟肼与维生素B₆结构相似，竞争性导致B₆缺乏）和肝损害。预防周围神经炎可同时服用维生素B₆。"
  },
  {
    id: "phar-033", subject: "pharmacology", chapter: "抗微生物药", type: "judge", difficulty: 2,
    trap: "absolute",
    question: "所有抗生素对病毒感染均有效。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "抗生素（抗菌药物）针对细菌，对病毒无效。"所有"和"均"都是绝对化表述——抗生素≠抗病毒药，抗菌和抗病毒是完全不同的药理范畴。普通感冒多为病毒感染，不应滥用抗生素。"
  },

  // ---- 第14章 抗恶性肿瘤药 ----
  {
    id: "phar-034", subject: "pharmacology", chapter: "抗恶性肿瘤药", type: "single", difficulty: 1,
    trap: "adjacent",
    question: "甲氨蝶呤的抗肿瘤机制是？",
    options: [
      "A. 抑制二氢叶酸还原酶（DHFR），干扰DNA合成",
      "B. 直接破坏DNA结构",
      "C. 抑制蛋白质合成",
      "D. 破坏细胞膜结构"
    ],
    answer: 0,
    explanation: "甲氨蝶呤为抗代谢类抗肿瘤药，抑制二氢叶酸还原酶→干扰叶酸代谢→抑制DNA合成→杀伤增殖期细胞（S期特异性）。注意与其他类型抗肿瘤药作用机制的区别。"
  },
  {
    id: "phar-035", subject: "pharmacology", chapter: "抗恶性肿瘤药", type: "judge", difficulty: 1,
    trap: "clinical",
    question: "大多数抗恶性肿瘤药选择性差，在杀伤肿瘤细胞的同时也损伤正常增殖旺盛的细胞（如骨髓、消化道黏膜、毛囊），导致骨髓抑制、恶心呕吐、脱发等不良反应。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "多数化疗药选择性差，主要不良反应包括：骨髓抑制（白细胞↓、血小板↓）→易感染出血；消化道反应（恶心呕吐）→最令患者痛苦；脱发（毛囊细胞受损）→可逆性。"
  },


  // ========================
  // 补充题目 (扩展题库)
  // ========================

  // --- 解剖学补充 ---
  {
    id: "anat-048", subject: "anatomy", chapter: "运动系统", type: "single", difficulty: 2,
    trap: "spatial_swap",
    question: "膝关节的组成不包括？",
    options: ["A. 股骨下端", "B. 胫骨上端", "C. 腓骨上端", "D. 髌骨"],
    answer: 2,
    explanation: "膝关节由股骨下端、胫骨上端和髌骨构成。腓骨不参与膝关节的组成——这是常见误区，腓骨头与胫骨外侧髁形成胫腓关节，而非膝关节。"
  },
  {
    id: "anat-049", subject: "anatomy", chapter: "消化系统", type: "judge", difficulty: 1,
    trap: "absolute",
    question: "阑尾根部体表投影均在麦氏点（McBurney点）。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "麦氏点是阑尾根部最常见的体表投映位置（脐与右髂前上棘连线中外1/3交界处），但阑尾位置存在个体差异（盆位、盲肠后位等），并非所有人均一致。"均"字暗示了绝对化表述。"
  },
  {
    id: "anat-050", subject: "anatomy", chapter: "神经系统", type: "single", difficulty: 3,
    trap: "spatial_swap",
    question: "关于锥体系（皮质脊髓束），说法正确的是？",
    options: [
      "A. 大部分纤维在延髓锥体处交叉到同侧",
      "B. 大部分纤维在延髓锥体交叉处交叉到对侧",
      "C. 全部纤维均在脊髓直接交叉",
      "D. 损伤后引起对侧软瘫"
    ],
    answer: 1,
    explanation: "皮质脊髓束大部分（70%~90%）在延髓锥体交叉处交叉到对侧（形成皮质脊髓侧束），小部分不交叉（皮质脊髓前束）。交叉后→对侧脊髓前角运动神经元。交叉方向和对侧支配关系是整个传导路的难点。"
  },

  // --- 生理学补充 ---
  {
    id: "phys-036", subject: "physiology", chapter: "血液循环", type: "single", difficulty: 2,
    trap: "clinical",
    question: "失血性休克时，机体最先出现的代偿反应是？",
    options: [
      "A. 交感神经兴奋，外周血管收缩",
      "B. 心率减慢",
      "C. 肾素-血管紧张素系统抑制",
      "D. 迷走神经兴奋"
    ],
    answer: 0,
    explanation: "失血→血压↓→压力感受器反射减弱→交感神经兴奋→心率↑、心肌收缩力↑、外周血管收缩→维持血压。这是休克早期的代偿机制。休克时迷走神经是减弱的，交感占优势。"
  },
  {
    id: "phys-037", subject: "physiology", chapter: "尿的生成与排放", type: "judge", difficulty: 2,
    trap: "spatial_swap",
    question: "大量出汗后尿量减少，主要是由于醛固酮分泌增多所致。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "大量出汗→血浆渗透压升高→ADH（抗利尿激素）分泌增多→水重吸收增加→尿量减少。这是渗透压感受器→ADH通路的作用，主要是ADH而非醛固酮。醛固酮受肾素-血管紧张素和血K⁺/Na⁺调节。"
  },
  {
    id: "phys-038", subject: "physiology", chapter: "细胞的基本功能", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "骨骼肌兴奋-收缩耦联的关键因子是？",
    options: ["A. Na⁺", "B. K⁺", "C. Ca²⁺", "D. Mg²⁺"],
    answer: 2,
    explanation: "骨骼肌兴奋-收缩耦联：动作电位→横管→终池释放Ca²⁺→Ca²⁺与肌钙蛋白结合→原肌球蛋白移位→肌动蛋白与肌球蛋白结合→肌肉收缩。Ca²⁺是整个耦联过程的核心耦联因子。"
  },

  // --- 药物学补充 ---
  {
    id: "phar-036", subject: "pharmacology", chapter: "中枢神经系统药", type: "single", difficulty: 2,
    trap: "absolute",
    question: "关于吗啡镇痛作用的特点，正确的描述是？",
    options: [
      "A. 对所有类型的疼痛均同样有效",
      "B. 对慢性钝痛的效果优于急性锐痛",
      "C. 镇痛作用弱于阿司匹林",
      "D. 不产生欣快感"
    ],
    answer: 1,
    explanation: "吗啡对慢性钝痛（持续性）效果好于急性锐痛（间歇性），同时产生欣快感（这是成瘾性原因之一）。A中"对所有类型均同样有效"是绝对化错误——吗啡对不同类型疼痛疗效不同。"
  },
  {
    id: "phar-037", subject: "pharmacology", chapter: "心血管系统药", type: "multi", difficulty: 2,
    trap: "clinical",
    question: "硝苯地平（钙通道阻滞剂）的临床应用包括？（多选）",
    options: ["A. 高血压", "B. 心绞痛（变异型心绞痛效果尤佳）", "C. 快速型心律失常", "D. 心力衰竭（急性心衰时需慎用）"],
    answer: [0, 1],
    explanation: "硝苯地平（二氢吡啶类CCB）主要用于高血压和心绞痛（尤其变异型），对血管的选择性高于心脏。非二氢吡啶类（维拉帕米）才用于心律失常。硝苯地平一般不用于心衰——可能反射性兴奋交感神经。"
  },
  {
    id: "phar-038", subject: "pharmacology", chapter: "抗微生物药", type: "single", difficulty: 2,
    trap: "adjacent",
    question: "氨基糖苷类抗生素（如庆大霉素）最突出的不良反应是？",
    options: ["A. 耳毒性和肾毒性", "B. 肝毒性", "C. 心脏毒性", "D. 血液系统毒性"],
    answer: 0,
    explanation: "氨基糖苷类（庆大霉素、阿米卡星、链霉素等）最突出的不良反应是耳毒性（不可逆的前庭和耳蜗损伤→眩晕/耳聋）和肾毒性（损害近曲小管）。这是限制其临床应用的主要因素。"
  }
];
