import { add } from '../../api/post'
let globalData = getApp().globalData;
Page({
  data: {
    fileList: [],
    needList: [],
    content: '',
    globalData,
    loading: false,
  },
  // 删除图片或者视频
  delete(event) {
    const { index } = event.detail;
    let listImg = this.data.fileList;
    listImg.splice(index, 1);
    let temp = this.data.needList;
    listImg.splice(index, 1);
    this.setData({ fileList: listImg, needList: temp });

  },
  afterRead(event) {
    const { file } = event.detail;
    let that = this;
    const token = wx.getStorageSync('token') || '';
    file.forEach(item => {
      wx.uploadFile({
        url: that.data.globalData.URL + '/api/upload',
        header: {
          Authorization: token
        },
        filePath: item.url,
        name: 'file',
        success({ data }) {
          let listImg = that.data.fileList;
          listImg.push({ url: that.data.globalData.URL + JSON.parse(data).result.url });
          let temp = that.data.needList;
          temp.push({ url: JSON.parse(data).result.url });
          that.setData({ fileList: listImg, needList: temp });
        },
      });
    });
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
    if (this.data.needList.length == 0) {
      wx.showToast({
        title: '请上传图片',
        icon: 'error'
      });
      return
    };
    this.setData({ loading: true });
    let urlArray = this.data.needList;
    let file;
    if (urlArray.length != 0) {
      file = urlArray.map(item => item.url).join(',');
    };
    await add({
      content: this.data.content, user_id: userInfo.id,
      file,
    });
    wx.showToast({
      title: '发布成功',
      icon: 'success'
    });
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/post/index'
      });
      this.setData({ loading: false, content: '', fileList: [], needList: [] });
    }, 800);
  }
});
