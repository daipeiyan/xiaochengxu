import { list as clubList } from '../../api/club';
import { add, listUser } from '../../api/member';
import { addPrefixToRichText } from '../../tool/index';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    clubData: [],
    contentHeight: 200,
    status: 0
  },


  goToDeptSearch() {
    const club = this.data.clubData[0];
    if (!club) {
      wx.showToast({ title: '社团数据未加载', icon: 'error' });
      return;
    }
    wx.navigateTo({
      url: `/views/search/index?club_id=${club.id}&&club_name=${club.name}`
    });
  },
  // 获取数据
  async getList(id) {
    wx.showLoading();
    const userInfo = wx.getStorageSync('userInfo');
    const { result: clubData } = await clubList({ id });
    clubData[0].introduce = addPrefixToRichText(clubData[0].introduce);
    const { result } = await listUser({ user_id: userInfo.id, club_id: clubData[0].id });
    this.setData({
      clubData,
      status: result.length > 0 ? result[0].status : 0
    });
    wx.hideLoading();
  },
  // 申请加入社团
  async handAdd() {
    const userInfo = wx.getStorageSync('userInfo');
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    wx.showLoading();
    await add({ user_id: userInfo.id, club_id: this.data.clubData[0].id });
    wx.hideLoading();
    wx.showToast({
      title: '申请成功审核中',
    });
    this.setData({
      status: 1
    })
  },
  onLoad(options) {
    // console.log('详情��� options:', options);
    const that = this;
    this.getList(options.id);
    wx.getSystemInfo({
      success(res) {
        const screenHeight = res.windowHeight;
        that.setData({
          contentHeight: screenHeight - 160
        })
      }
    })
  },
})