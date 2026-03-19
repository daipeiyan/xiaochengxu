let globalData = getApp().globalData;
import { list, edit } from '../../api/user';
Page({
  data: {
    globalData,
    disabled: true,
    userInfo: {
      username: '',
      password: '',
      avatar: '',
      name: '',
      gender: '',
      age: '',
      department: '',
    },
    avatar: '',
    password: '',
    nickname: '',
    fileList: [],
    url: '',
    is_recommend: true,
    showPassword: false,
    password: '',
    confirmPassword: '',
    passwordType: 'password',
    confirmPasswordType: 'password',
  },
  // 保存修改
  async submit() {
    wx.showLoading();
    await edit({ id: this.data.userInfo.id, nickname: this.data.nickname, picture: this.data.url, is_recommend: this.data.is_recommend ? 1 : 2 });
    wx.hideLoading();
    wx.showToast({
      title: '保存成功',
    });
  },
  // 上传头像
  afterRead(event) {
    const { file } = event.detail;
    let that = this;
    wx.uploadFile({
      url: this.data.globalData.URL + '/api/upload',
      filePath: file.url,
      name: 'file',
      success({ data }) {
        that.setData({
          fileList: [{ url: that.data.globalData.URL + JSON.parse(data).result.url }],
          url: JSON.parse(data).result.url
        });
      },
    });
  },
  del() {
    this.setData({ fileList: [], url: '' })
  },
  async getUser() {
    const user_id = wx.getStorageSync('userInfo').id;
    let that = this;
    wx.showLoading();
    let { result } = await list({ id: user_id })
    let userInfo = result[0];
    this.setData({
      userInfo,
      avatar: this.data.globalData.URL + userInfo.picture,
      nickname: userInfo.nickname,
      fileList: [{ url: that.data.globalData.URL + userInfo.picture }],
      url: userInfo.picture,
      is_recommend: userInfo.is_recommend == 1
    });
    wx.hideLoading()
  },
  onLoad() {
    this.getUser();
  },
  onChange(event) {
    this.setData({
      is_recommend: event.detail,
    });
  },
  onOpenPassword() {
    this.setData({ showPassword: true })
  },
  onClose() {
    this.setData({ showPassword: false, password: '', confirmPassword: '' })
  },
  async onConfirm() {
    const { password, confirmPassword, userInfo } = this.data;
    if (!password) return;
    if (password != confirmPassword) {
      wx.showToast({
        icon: 'error',
        title: '两次密码不一致',
      });
      return
    };
    wx.showLoading();
    await edit({ id: userInfo.id, password });
    wx.hideLoading();
    wx.showToast({
      title: '密码修改成功',
    });
    this.onClose()
  },
  onChangeType(e) {
    let index = e.currentTarget.dataset.index;
    if (index == 1) {
      this.setData({ passwordType: this.data.passwordType == 'text' ? 'password' : 'text' })
    } else {
      this.setData({ confirmPasswordType: this.data.confirmPasswordType == 'text' ? 'password' : 'text' })
    }
  }
})