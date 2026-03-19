import { list as announcementList } from '../../api/announcement';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    announcementData: [],
  },
  // 获取数据
  async getList(id) {
    wx.showLoading();
    const { result: announcementData } = await announcementList({id});
    this.setData({
      announcementData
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