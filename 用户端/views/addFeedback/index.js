import { add } from '../../api/feedback';
let globalData = getApp().globalData;
Page({
  data: {
    content: '',
    globalData,
    loading: false,
  },
  // 发布
  async submit() {
    let userInfo = wx.getStorageSync('userInfo');
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    if (this.data.content == '') {
      wx.showToast({
        title: '请输入内容',
        icon: 'error'
      });
      return
    };
    this.setData({ loading: true });
    await add({
      content: this.data.content, user_id: userInfo.id
    });
    wx.showToast({
      title: '反馈成功',
      icon: 'success'
    });
    setTimeout(() => {
      wx.navigateBack();
      this.setData({ loading: false, content: '' });
    }, 800);
  }
});
