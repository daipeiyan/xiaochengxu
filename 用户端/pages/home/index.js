import { list as carouselList } from '../../api/carousel';
import { list as activityList, recommendList } from '../../api/activity';
import { list as userList, edit as userEdit } from '../../api/user';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    boxData: [
      {
        txt: '所有活动',
        src: 'remenhuodong',
        bk: 'linear-gradient(#96fbc4 ,#88c9d5 100%)'
      },
      {
        txt: '活动动态',
        src: 'dongtai2',
        bk: 'linear-gradient(135deg,#5EFCE8 15%,#736EFE 100%);'
      },
      {
        txt: '系统公告',
        src: 'lingdang',
        bk: 'linear-gradient(160deg, #0093E9 0%, #80D0C7 100%)'
      },
      {
        txt: '在线反馈',
        src: 'wentifankui',
        bk: 'linear-gradient(#88c9d5 ,#3cba92 100%)'
      },
    ],
    carouselData: [],
    activityData: [],//活动数据
    clubBk: ['linear-gradient(120deg,#84fab0 0%, #8fd3f4 100%)', 'linear-gradient(90deg,#38f9d7 ,#43e97b 100%)', 'linear-gradient(135deg,#ABDCFF 10%,#0396FF 100%)', 'linear-gradient(135deg,#81FFEF 10%,#F067B4 100%)'],
    showRecommend: false,//是否显示推荐弹窗
    recommendData: [],//推荐活动
  },
  // 获取轮播图、活动数据
  async getList() {
    wx.showLoading();
    const { result: carouselData } = await carouselList();
    const { result: activityData } = await activityList({ hot: true, s_status: 2, c_status: 2 });
    this.setData({
      carouselData,
      activityData,
    });
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo.id) {
      const { result: recommendData } = await recommendList({ user_id: userInfo.id });
      const { result } = await userList({ id: userInfo.id });
      const lastCloseDate = wx.getStorageSync('popupCloseDate');
      const today = new Date().toDateString()
      this.setData({ recommendData, showRecommend: recommendData.length > 0 && result[0].is_recommend == 1 && lastCloseDate != today });
    };
    wx.hideLoading();
  },
  // 跳转
  jump(e) {
    let num = parseInt(e.currentTarget.dataset.num);
    const obj = {
      0: "/pages/club/index",
      1: "/views/news/index",
      2: "/views/announcement/index",
      3: "/views/addFeedback/index",
      4: "/views/search/index",
    };
    if (num == 0) {
      wx.switchTab({
        url: obj[num],
      });
      return;
    }
    wx.navigateTo({
      url: obj[num],
    });
  },
  // 进入活动详情
  jumpActivityDetails(e) {
    this.onClose()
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
  // 关闭弹窗
  onClose() {
    this.setData({ showRecommend: false });
    const today = new Date().toDateString()
    wx.setStorageSync('popupCloseDate', today);
  },
  // 不再提示
  onCloseForever() {
    this.setData({ showRecommend: false });
    const userInfo = wx.getStorageSync('userInfo');
    userEdit({ id: userInfo.id, is_recommend: 2 })
  },
})