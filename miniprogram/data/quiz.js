const RESULTS = {
  dew: {
    name: "青瓷晨露",
    line: "你把一天从很轻的地方打开。适合早一点出门，也适合把消息留到太阳上来再回。",
    tags: "清晨、少说话、空气是凉的",
    sky: "#d7eee6",
    ink: "#1b2a26"
  },
  sun: {
    name: "窗台暖阳",
    line: "你喜欢把时间摊在光里。人可以来，但不用很多，晒着就很好。",
    tags: "下午、地板上的光、慢慢逛",
    sky: "#f3ddb8",
    ink: "#1b2a26"
  },
  tide: {
    name: "潮汐黄昏",
    line: "你习惯把一件事放到天色变暗再结束。风大一点也没关系，你走得不急。",
    tags: "黄昏、有风、看着远处",
    sky: "#f0c2a4",
    ink: "#1b2a26"
  },
  rain: {
    name: "雨声书架",
    line: "你需要一种被包住的声音。雨天、一本书、一盏灯，就够你把脑子放下来。",
    tags: "下雨、看书、窗是关着的",
    sky: "#c5d0d8",
    ink: "#1b2a26"
  },
  moon: {
    name: "月白回廊",
    line: "你的精神在夜里会变清楚。不吵，有一盏灯，有一段可以来回走的路。",
    tags: "夜里、安静、灯还亮着",
    sky: "#1f3338",
    ink: "#1b2a26"
  },
  snow: {
    name: "灯下初雪",
    line: "你喜欢冷和暖挨在一起。外面可以很静，手里最好有一杯热的。",
    tags: "冷天、热饮、小灯",
    sky: "#e4ebef",
    ink: "#1b2a26"
  }
};

const ORDER = ["dew", "sun", "tide", "rain", "moon", "snow"];

const QUESTIONS = [
  {
    title: "空下来的时候，你更想待在哪种光线里？",
    options: [
      ["有雾的清晨", "dew"],
      ["晒进房间的下午", "sun"],
      ["海边，太阳快落下去", "tide"],
      ["下雨，人在窗边", "rain"]
    ]
  },
  {
    title: "如果出门走走，你更想怎么走？",
    options: [
      ["起得很早，街上还没有人", "dew"],
      ["慢慢逛，看到什么看什么", "sun"],
      ["等天黑一点再走", "moon"],
      ["天冷也出去，回来喝热的", "snow"]
    ]
  },
  {
    title: "你更想听见哪种声音？",
    options: [
      ["鸟叫，还有一点风", "dew"],
      ["潮水一下一下", "tide"],
      ["雨打在玻璃上", "rain"],
      ["很轻，或者干脆安静", "moon"]
    ]
  },
  {
    title: "晚上你更想怎么待着？",
    options: [
      ["坐在有光的地方，待很久", "sun"],
      ["听雨，翻几页书", "rain"],
      ["看看月亮", "moon"],
      ["灯开着，窗外很冷很静", "snow"]
    ]
  },
  {
    title: "朋友说出来坐坐，你更想约在？",
    options: [
      ["早上，刚开门的店", "dew"],
      ["有太阳的长椅", "sun"],
      ["天快黑的桥上或江边", "tide"],
      ["晚上还亮着灯的小店", "moon"]
    ]
  },
  {
    title: "如果今天只拍一张照片，你拍？",
    options: [
      ["海平面", "tide"],
      ["玻璃上的雨", "rain"],
      ["月亮", "moon"],
      ["路灯下面的细雪", "snow"]
    ]
  },
  {
    title: "你想怎么形容这种感觉？",
    options: [
      ["像刚刚醒过来", "dew"],
      ["像被太阳晒过", "sun"],
      ["像外面冷，里面热", "snow"],
      ["像一天在慢慢落下去", "tide"]
    ]
  }
];

const PAIRS = {
  "dew|dew": "你们的光线很近。一起出门，不用商量太久。",
  "sun|sun": "你们都想把时间摊开。找一块有太阳的地方就够了。",
  "tide|tide": "你们都走得不急。约在天快黑的时候，最不容易散。",
  "rain|rain": "你们都需要一点被包住的声音。雨天就近找一家店。",
  "moon|moon": "你们都在夜里更清楚。路不用长，灯别太亮。",
  "snow|snow": "你们都吃得消一点冷。记得有一杯热的。",
  "dew|sun": "一个负责早起，一个负责把下午留长。",
  "dew|tide": "从清晨接到黄昏，中间可以很少说话。",
  "dew|rain": "都喜欢安静。一个在户外，一个在窗里。",
  "dew|moon": "你们把热闹让给白天的中间那段。",
  "dew|snow": "都吃得消一点冷，记得带一杯热的。",
  "sun|tide": "一个把光留住，一个目送它落下去。",
  "rain|sun": "晴天出门，雨天就近找一家店。",
  "moon|sun": "一个在白天摊开，一个在夜里才想说话。",
  "snow|sun": "都喜欢待着。一个晒太阳，一个靠灯。",
  "rain|tide": "都听得进重复的声音，海或者雨。",
  "moon|tide": "从黄昏走到夜里，适合慢慢散步。",
  "snow|tide": "都喜欢看远处。一个看海平面，一个看落雪。",
  "moon|rain": "适合约在室内，灯别太亮。",
  "rain|snow": "都想被包住。雨天或冷天，找一个能坐久的地方。",
  "moon|snow": "夜里最合适。路短一点，灯暖一点。"
};

function pairLine(a, b) {
  const key = [a, b].sort().join("|");
  return PAIRS[key] || "";
}

function winnerId(picks) {
  const scores = {};
  ORDER.forEach((id) => {
    scores[id] = 0;
  });
  picks.forEach((id) => {
    scores[id] += 1;
  });
  const max = Math.max.apply(null, ORDER.map((id) => scores[id]));
  const top = ORDER.filter((id) => scores[id] === max);
  const last = picks[picks.length - 1];
  return top.indexOf(last) >= 0 ? last : top[0];
}

function isResultId(id) {
  return ORDER.indexOf(id) >= 0;
}

module.exports = {
  RESULTS,
  ORDER,
  QUESTIONS,
  pairLine,
  winnerId,
  isResultId
};
