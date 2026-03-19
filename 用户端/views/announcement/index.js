import { list as announcementList } from '../../api/announcement';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    announcementData: [],
  },
  // 获取数据
  async getList() {
    wx.showLoading();
    const { result: announcementData } = await announcementList();

    this.setData({
      announcementData: announcementData.map((item) => {
        return { ...item, created:item.created.split(" ")[0],details:item.details.replace(/<\/?[^>]+(>|$)/g, "")}
      })
    });
    wx.hideLoading();
  },
  // 进入详情
  jumpAnnouncementDetails(e) {
    let id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/views/announcementDetails/index' + '?id=' + id,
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