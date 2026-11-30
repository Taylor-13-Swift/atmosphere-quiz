const quiz = require("../../data/quiz.js");

Page({
  data: {
    step: 0,
    total: quiz.QUESTIONS.length,
    title: "",
    options: [],
    progress: 0
  },
  picks: [],
  onLoad() {
    this.picks = [];
    this.showStep(0);
  },
  onShow() {
    wx.setNavigationBarColor({
      frontColor: "#000000",
      backgroundColor: "#f6f1e4"
    });
  },
  showStep(step) {
    const question = quiz.QUESTIONS[step];
    this.setData({
      step,
      title: question.title,
      options: question.options.map((item) => ({ text: item[0], id: item[1] })),
      progress: Math.round(((step + 1) / quiz.QUESTIONS.length) * 100)
    });
  },
  choose(event) {
    const id = event.currentTarget.dataset.id;
    this.picks[this.data.step] = id;
    const next = this.data.step + 1;
    if (next >= quiz.QUESTIONS.length) {
      getApp().globalData.picks = this.picks.slice();
      wx.redirectTo({ url: "/pages/result/result" });
      return;
    }
    this.showStep(next);
  },
  back() {
    if (this.data.step > 0) this.showStep(this.data.step - 1);
  }
});
