App({
  globalData: {
    picks: [],
    fromId: ""
  },
  onLaunch(options) {
    this.rememberFrom(options);
  },
  onShow(options) {
    this.rememberFrom(options);
  },
  rememberFrom(options) {
    const quiz = require("./data/quiz.js");
    const from = options && options.query && options.query.from;
    if (quiz.isResultId(from)) {
      this.globalData.fromId = from;
    }
  }
});
