import { list, del } from '../../api/post';
var globalData = getApp().globalData;
Page({
  data: {
    postData: [],
    globalData
  },
  // 预览图片
  pre(event) {
    let { src, files } = event.currentTarget.dataset;
    let fileNameArray = files.split(',');
    const videoExtensions = ['mp4', 'avi', 'mov', 'mkv', 'wmv'];
    const filteredArray = fileNameArray.filter(item => {
      const fileExtension = item.split('.').pop().toLowerCase();
      return videoExtensions.indexOf(fileExtension) === -1;
    });
    const urls = filteredArray.map(fileName => this.data.globalData.URL + fileName);
    wx.previewImage({
      current: src, // 当前显示图片的http链接
      urls: urls // 需要预览的图片http链接列表
    })
  },
  // 去交流圈详情
  goTeaDetail(e) {
    let id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/views/postDetails/index' + '?id=' + id,
    });
  },
  // 删除
  del(event) {
    let { item } = event.currentTarget.dataset;
    wx.showModal({
      title: '删除',
      content: '确认删除吗',
      complete: async(res) => {
        if (res.confirm) {
          wx.hideLoading();
          await del({ id: item.id })
          wx.hideLoading();
          this.getList();
        }
      }
    })
  },
  //获取数据
  async getList() {
    wx.showLoading();
    let userInfo = wx.getStorageSync('userInfo');
    const { result } = await list({ user_id: userInfo.id })
    this.setData({ postData: result });
    wx.hideLoading();
  },
  onShow() {
    this.getList();
  }
})