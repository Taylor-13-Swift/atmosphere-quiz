const quiz = require("../../data/quiz.js");

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";
  let cursor = y;
  text.split("").forEach((ch) => {
    const trial = line + ch;
    if (ctx.measureText(trial).width > maxWidth && line) {
      ctx.fillText(line, x, cursor);
      line = ch;
      cursor += lineHeight;
    } else {
      line = trial;
    }
  });
  if (line) ctx.fillText(line, x, cursor);
  return cursor + lineHeight;
}

function drawSky(ctx, id, w, h) {
  const x = (n) => (n / 360) * w;
  const y = (n) => (n / 168) * h;
  if (id === "dew") {
    ctx.fillStyle = "#d7eee6";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f7fbf8";
    ctx.beginPath();
    ctx.arc(x(78), y(118), x(28), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b7d8cc";
    ctx.beginPath();
    ctx.moveTo(0, y(132));
    ctx.bezierCurveTo(x(80), y(118), x(140), y(146), x(220), y(128));
    ctx.bezierCurveTo(x(280), y(116), x(320), y(124), w, y(118));
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
  } else if (id === "sun") {
    ctx.fillStyle = "#f3ddb8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff4d8";
    ctx.beginPath();
    ctx.arc(x(250), y(64), x(34), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f7e7c8";
    ctx.fillRect(x(46), y(36), x(92), y(120));
    ctx.strokeStyle = "#e2c48a";
    ctx.lineWidth = 3;
    ctx.strokeRect(x(46), y(36), x(92), y(120));
    ctx.beginPath();
    ctx.moveTo(x(46), y(96));
    ctx.lineTo(x(138), y(96));
    ctx.stroke();
    ctx.fillStyle = "#efc56a";
    ctx.fillRect(x(58), y(112), x(68), y(10));
  } else if (id === "tide") {
    ctx.fillStyle = "#f0c2a4";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#3f6f78";
    ctx.fillRect(0, y(96), w, h - y(96));
    ctx.fillStyle = "#fff1dc";
    ctx.beginPath();
    ctx.arc(x(168), y(96), x(16), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#d7ecec";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y(118));
    ctx.quadraticCurveTo(x(40), y(108), x(80), y(118));
    ctx.quadraticCurveTo(x(120), y(128), x(160), y(118));
    ctx.stroke();
  } else if (id === "rain") {
    ctx.fillStyle = "#c5d0d8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#8ea0ad";
    ctx.lineWidth = 2;
    [[40, 20, 32, 48], [90, 12, 82, 44], [150, 24, 142, 52], [210, 10, 202, 40], [270, 22, 262, 50], [320, 14, 312, 42]].forEach((d) => {
      ctx.beginPath();
      ctx.moveTo(x(d[0]), y(d[1]));
      ctx.lineTo(x(d[2]), y(d[3]));
      ctx.stroke();
    });
    ctx.fillStyle = "#6d8b84";
    ctx.fillRect(x(214), y(78), x(18), y(70));
    ctx.fillStyle = "#8aa39a";
    ctx.fillRect(x(236), y(86), x(16), y(62));
    ctx.fillStyle = "#3f5c56";
    ctx.fillRect(x(256), y(74), x(20), y(74));
    ctx.fillStyle = "#d7c4a4";
    ctx.fillRect(x(280), y(90), x(14), y(58));
  } else if (id === "moon") {
    ctx.fillStyle = "#1f3338";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e7efe8";
    ctx.beginPath();
    ctx.arc(x(250), y(52), x(22), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#d5e4dc";
    ctx.lineWidth = 3;
    ctx.strokeRect(x(40), y(78), x(168), y(70));
    ctx.strokeStyle = "#8eaaa4";
    ctx.lineWidth = 2;
    [96, 114, 132].forEach((row) => {
      ctx.beginPath();
      ctx.moveTo(x(40), y(row));
      ctx.lineTo(x(208), y(row));
      ctx.stroke();
    });
    ctx.fillStyle = "#f2d48a";
    ctx.fillRect(x(150), y(108), x(16), y(16));
  } else {
    ctx.fillStyle = "#e4ebef";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff";
    [[48, 36, 2], [96, 58, 2], [70, 88, 1.5], [130, 30, 2], [168, 70, 1.5]].forEach((dot) => {
      ctx.beginPath();
      ctx.arc(x(dot[0]), y(dot[1]), x(dot[2]), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#f7f4ee";
    ctx.fillRect(x(196), y(48), x(92), y(78));
    ctx.strokeStyle = "#c5d0d4";
    ctx.strokeRect(x(196), y(48), x(92), y(78));
    ctx.fillStyle = "#f0c27a";
    ctx.fillRect(x(214), y(66), x(56), y(40));
  }
}

Page({
  data: {
    id: "",
    name: "",
    line: "",
    tags: "",
    nick: "",
    shareLine: "",
    pairText: "",
    toast: ""
  },
  onLoad() {
    const picks = getApp().globalData.picks || [];
    if (picks.length !== quiz.QUESTIONS.length) {
      wx.redirectTo({ url: "/pages/index/index" });
      return;
    }
    const id = quiz.winnerId(picks);
    const item = quiz.RESULTS[id];
    const fromId = getApp().globalData.fromId;
    let pairText = "";
    if (quiz.isResultId(fromId)) {
      pairText = "朋友的光线是" + quiz.RESULTS[fromId].name + "。" + quiz.pairLine(id, fromId);
    }
    this.setData({
      id,
      name: item.name,
      line: item.line,
      tags: item.tags,
      shareLine: "我的光线是" + item.name + "。你呢？",
      pairText
    });
    wx.setNavigationBarColor({
      frontColor: id === "moon" ? "#ffffff" : "#000000",
      backgroundColor: item.sky
    });
  },
  onNick(event) {
    const nick = event.detail.value || "";
    const shown = nick.trim();
    const prefix = shown ? shown + "的光线是" : "我的光线是";
    this.setData({
      nick,
      shareLine: prefix + this.data.name + "。你呢？"
    });
  },
  again() {
    getApp().globalData.picks = [];
    wx.redirectTo({ url: "/pages/quiz/quiz" });
  },
  onShareAppMessage() {
    return {
      title: this.data.shareLine || "测测你的光线",
      path: "/pages/index/index?from=" + this.data.id
    };
  },
  saveCard() {
    const run = () => this.paintAndSave();
    wx.getSetting({
      success: (setting) => {
        if (setting.authSetting["scope.writePhotosAlbum"]) {
          run();
          return;
        }
        wx.authorize({
          scope: "scope.writePhotosAlbum",
          success: run,
          fail: () => {
            this.setData({ toast: "没有相册权限。截图这张卡也可以发。" });
          }
        });
      },
      fail: () => this.setData({ toast: "先截图这张卡。保存图片稍后再试。" })
    });
  },
  paintAndSave() {
    wx.createSelectorQuery()
      .select("#poster")
      .fields({ node: true, size: true })
      .exec((res) => {
        const info = res && res[0];
        if (!info || !info.node) {
          this.setData({ toast: "这张卡可以直接截图。" });
          return;
        }
        const canvas = info.node;
        const ctx = canvas.getContext("2d");
        const dpr = wx.getWindowInfo().pixelRatio || 2;
        const width = info.width;
        const height = info.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        ctx.fillStyle = "#f6faf7";
        ctx.fillRect(0, 0, width, height);
        const skyH = 150;
        drawSky(ctx, this.data.id, width, skyH);
        ctx.fillStyle = "#3e534c";
        ctx.font = "14px sans-serif";
        ctx.fillText("你的光线", 18, skyH + 28);
        ctx.fillStyle = "#1b2a26";
        ctx.font = "28px sans-serif";
        ctx.fillText(this.data.name, 18, skyH + 64);
        ctx.font = "16px sans-serif";
        let y = wrapText(ctx, this.data.line, 18, skyH + 98, width - 36, 24);
        ctx.fillStyle = "#3e534c";
        y = wrapText(ctx, this.data.tags, 18, y + 6, width - 36, 22);
        ctx.strokeStyle = "#b7c9c0";
        ctx.beginPath();
        ctx.moveTo(18, y + 8);
        ctx.lineTo(width - 18, y + 8);
        ctx.stroke();
        ctx.fillStyle = "#1b2a26";
        y = wrapText(ctx, this.data.shareLine, 18, y + 32, width - 36, 22);
        if (this.data.pairText) {
          ctx.fillStyle = "#3e534c";
          y = wrapText(ctx, this.data.pairText, 18, y + 4, width - 36, 22);
        }
        ctx.fillStyle = "#3e534c";
        ctx.font = "12px sans-serif";
        wrapText(ctx, "仅供娱乐，趣味玩梗，不是心理测评。", 18, Math.min(y + 12, height - 28), width - 36, 18);
        wx.canvasToTempFilePath({
          canvas,
          success: (file) => {
            wx.saveImageToPhotosAlbum({
              filePath: file.tempFilePath,
              success: () => this.setData({ toast: "已经保存到相册。" }),
              fail: () => this.setData({ toast: "没有写入相册。截图这张卡也可以发。" })
            });
          },
          fail: () => this.setData({ toast: "图片没生成。截图这张卡也可以发。" })
        });
      });
  }
});
