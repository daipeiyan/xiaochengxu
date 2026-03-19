import { list } from '../../api/post';
let globalData = getApp().globalData;
Page({
  data: {
    postData: [],
    globalData,
    value: '',
  },

  // 查看详情
  goPostDetail(e) {
    let id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/views/postDetails/index' + '?id=' + id,
    });
  },

  // 发布帖子
  add() {
    let userInfo = wx.getStorageSync('userInfo');
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    wx.navigateTo({
      url: '/views/addPost/index',
    });
  },
  // 获取数据
  async getList() {
    const { result } = await list({ content: this.data.value });
    this.setData({ postData: result });
  },
  onShow() {
    this.getList();
  },
  onPullDownRefresh() {
    this.getList();
    wx.stopPullDownRefresh()
  },
})