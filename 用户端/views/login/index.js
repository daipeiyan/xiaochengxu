import { login } from '../../api/user';
let globalData = getApp().globalData;
Page({
  data: {
    globalData,
    username: '',
    password: '',
    loading: false
  },
  // 登录
  async login() {
    if (this.data.username == '' || this.data.password == '') {
      return
    };
    try {
      this.setData({ loading: true })
      const { result, code } = await login({
        username: this.data.username,
        password: this.data.password
      });
      if (code == 0) {
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        });
        wx.setStorageSync('userInfo', result.userInfo);
        wx.setStorageSync('token', result.token);
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/home/index',
          })
        }, 800);
      };
    } finally {
      this.setData({ loading: false })
    }
  }
})