import { list as applyList } from '../../api/apply';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    applyData: [],
  },
  async getList() {
    wx.showLoading();
    const userInfo = wx.getStorageSync('userInfo');
    const { result: applyData } = await applyList({user_id:userInfo.id});
    this.setData({
      applyData
    });
    wx.hideLoading();
  },
    // 进入详情
    jumpActivityDetails(e) {
      let id = e.currentTarget.dataset.id;
      wx.navigateTo({
        url: '/views/activityDetails/index' + '?id=' + id,
      });
    },
  onLoad() {
    this.getList();
  },
  onPullDownRefresh() {
    this.getList();
    wx.stopPullDownRefresh()
  },
})