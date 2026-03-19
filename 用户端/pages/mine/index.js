import { list } from '../../api/user';
import { list as newsList } from '../../api/news';
let globalData = getApp().globalData;
import { list as applyList } from '../../api/apply';
Page({
  data: {
    logo: '/public/logo/logo-1.png',
    userInfo: {},
    globalData,
    boxData: [
      {
        txt: '消息列表',
        src: 'kefu',
        bk: 'linear-gradient(90deg,#74ebd5 ,#9face6 100%)'
      },
      {
        txt: '活动报名',
        src: 'baoming',
        bk: 'linear-gradient(135deg,#5EFCE8 15%,#736EFE 100%);'
      },
      {
        txt: '我的圈子',
        src: 'quanzi',
        bk: 'linear-gradient(160deg, #0093E9 0%, #80D0C7 100%)'
      },
      {
        txt: '个人信息',
        src: 'gerenxinxi',
        bk: 'linear-gradient(#88c9d5 ,#3cba92 100%)'
      },
      {
        txt: '我的反馈',
        src: 'wentifankui1',
        bk: 'linear-gradient(120deg,#e0c3fc ,#8ec5fc 100%)'
      },
      {
        txt: '退出登录',
        src: 'tuichu',
        bk: 'linear-gradient(#96fbc4 ,#88c9d5 100%)'
      },

    ],
    newsData: [],
    point: 0,//积分
  },
  jump(e) {
    let userInfo = wx.getStorageSync('userInfo');
    let num = parseInt(e.currentTarget.dataset.num);
    if (num == 5) {
      this.logout();
      return
    }
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    const obj = {
      0: "/views/chatList/index",
      1: "/views/myActivity/index",
      2: "/views/myPost/index",
      3: "/views/myData/index",
      4: "/views/myFeedback/index",
    };
    wx.navigateTo({
      url: obj[num],
    });

  },
  // 登录
  login() {
    wx.navigateTo({
      url: '/views/login/index',
    })
  },
  // 退出登录
  logout() {
    wx.clearStorageSync();
    this.setData({ userInfo: {} })
  },
  // 查看更多动态
  jumpMore() {
    wx.navigateTo({
      url: '/views/news/index',
    });
  },
  // 进入动态详情
  jumpNewsDetails(e) {
    let id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/views/newsDetails/index' + '?id=' + id,
    });
  },
  async onShow() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo.id) {
      const { result } = await list({ id: userInfo.id });
      const { result: applyData } = await applyList({ user_id: userInfo.id, join: 2 });
      this.setData({
        userInfo: result[0],
        point: applyData.reduce((total, item) => total + (item.point || 0), 0)
      });
    }
  },
  async onLoad() {
    const { result: newsData } = await newsList({ random: 3 });
    this.setData({
      newsData: newsData.map((item) => {
        return { ...item, created: item.created.split(" ")[0] }
      })
    });
  }
})