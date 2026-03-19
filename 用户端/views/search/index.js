import { list as activityList } from '../../api/activity';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    activityData: [],
    value: '',
    club_id: ''
  },
  async getList() {
    const { club_id } = this.data;
    if (!this.data.value && !club_id) {
      this.setData({
        activityData: []
      });
      return
    };
    wx.showLoading();
    const { result: activityData } = await activityList({ content: this.data.value, club_id, s_status: 2, c_status: 2 });
    this.setData({
      activityData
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
  onLoad(options) {
    if (options.club_id) {
      this.setData({ club_id: options.club_id });
      wx.setNavigationBarTitle({
        title: options.club_name,
      })
      this.getList(options.club_id);
    }
  },
})