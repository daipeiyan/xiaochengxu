import { list } from '../../api/feedback';
Page({
  data: {
    feedbackData: [],
    userInfo: {}
  },
  async getList() {
    wx.showLoading()
    const { result } = await list({ user_id: this.data.userInfo.id });
    this.setData({ feedbackData: result });
    wx.hideLoading();
  },
  onLoad() {
    const userInfo = wx.getStorageSync('userInfo') || '';
    this.setData({ userInfo })
    this.getList();
  }
})