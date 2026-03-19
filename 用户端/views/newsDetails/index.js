import { list as newsList } from '../../api/news';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    newsData: [],
  },
  // 获取数据
  async getList(id) {
    wx.showLoading();
    const { result: newsData } = await newsList({id});
    this.setData({
      newsData
    });
    wx.hideLoading();
  },
  onLoad(options) {
    this.getList(options.id);
  },
  onPullDownRefresh() {
    this.getList();
    wx.stopPullDownRefresh()
  },
})