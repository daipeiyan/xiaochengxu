import { list as clubList } from '../../api/club';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    clubData: [],
    value: '',
  },
  // 获取数据
  async getList() {
    wx.showLoading();
    const { result: clubData } = await clubList({ content: this.data.value });
    this.setData({
      clubData
    });
    wx.hideLoading();
  },
  // 进入详情
  jumpClubDetails(e) {
    let { id, club_name } = e.currentTarget.dataset;
    wx.navigateTo({
      url: '/views/search/index' + '?club_id=' + id + '&&club_name=' + club_name,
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