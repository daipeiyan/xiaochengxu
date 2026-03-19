import { list as newsList } from '../../api/news';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    newsData: [],
    value:'',
  },
  // 获取数据
  async getList() {
    wx.showLoading();
    const { result: newsData } = await newsList({content:this.data.value});
    this.setData({
      newsData: newsData.map((item) => {
        return { ...item, created:item.created.split(" ")[0]}
      })
    });
    wx.hideLoading();
  },
  // 进入详情
  jumpNewsDetails(e) {
    let id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/views/newsDetails/index' + '?id=' + id,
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