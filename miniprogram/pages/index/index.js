const quiz = require("../../data/quiz.js");

Page({
  onLoad(options) {
    if (quiz.isResultId(options.from)) {
      getApp().globalData.fromId = options.from;
    }
  },
  start() {
    getApp().globalData.picks = [];
    wx.navigateTo({ url: "/pages/quiz/quiz" });
  },
  onShareAppMessage() {
    const fromId = getApp().globalData.fromId;
    const path = quiz.isResultId(fromId)
      ? "/pages/index/index?from=" + fromId
      : "/pages/index/index";
    return {
      title: "测测你的光线",
      path
    };
  }
});
