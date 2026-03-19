import { list as userList, edit as userEdit } from '../../api/user';
import { details as postDetails, editLove } from '../../api/post';
import { details as postCommentDetails, del, add } from '../../api/postComment';
const globalData = getApp().globalData;
Page({
  data: {
    postData: [],
    globalData,
    commentData: [],
    show: false,
    content: '',
    item: '',
    num: '',
    userInfo: {},
    place: '说点什么。。。',
    isLove: false,//是否点赞
  },
  // 长按删除自己的评论
  onLongPress(event) {
    let { item } = event.currentTarget.dataset;
    let that = this;
    if (item.user_id != this.data.userInfo.id) {
      return;
    }
    wx.showModal({
      title: '删除',
      content: '确认删除吗',
      complete: async (res) => {
        if (res.confirm) {
          wx.hideLoading();
          await del({ id: item.id, post_id: item.post_id });
          wx.hideLoading();
          that.getDetails(this.data.postData[0].id, false, false);
          that.getComment();
        };
      }
    })
  },
  showPop(event) {
    let userInfo = wx.getStorageSync('userInfo');
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    let { item, num } = event.currentTarget.dataset;
    this.setData({ show: true, item, num });
    if (num != undefined) {
      this.setData({ place: '评论' + ' ' + item.nickname });
    } else {
      this.setData({ place: '写下你想说的' });
    }
  },
  onClose() {
    this.setData({ show: false })
  },
  pre(event) {
    let { src, files } = event.currentTarget.dataset;
    let fileNameArray = files.split(',');
    const urls = fileNameArray.map(fileName => this.data.globalData.URL + fileName);
    wx.previewImage({
      current: src, // 当前显示图片的http链接
      urls: urls // 需要预览的图片http链接列表
    })
  },
  // 发布评论
  async submit() {
    let userInfo = wx.getStorageSync('userInfo');
    if (!this.data.content) {
      wx.showToast({
        title: '请输入内容',
        icon: 'error'
      });
      return
    };
    let params = {
      content: this.data.content,
      user_id: userInfo.id,
    };
    if (this.data.item != undefined) {
      if (this.data.num == 1) {
        params.p_id = this.data.item.id;
      } else {
        params.p_id = this.data.item.p_id;
      }
      params.t_user_id = this.data.item.user_id;
    } else {
      params.post_id = this.data.postData[0].id
    };
    await add(params);
    wx.showToast({
      title: '评论成功',
      icon: 'success'
    });
    this.setData({ loading: false, content: '', show: false, item: '' });
    this.getDetails(this.data.postData[0].id, false, false);
    this.getComment();
  },
  // 获取评论
  async getComment() {
    const { result } = await postCommentDetails({ post_id: this.data.postData[0].id })
    this.setData({ commentData: result });
  },
  // 点赞
  async submitLove(e) {
    let userInfo = wx.getStorageSync('userInfo');
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    let id = e.currentTarget.dataset.id;
    const { result: res } = await userList({ id: this.data.userInfo.id });
    let result = res[0];
    let postIds = result.love_post ? JSON.parse(result.love_post) : [];
    let isAdd = true;
    if (postIds.includes(id)) {
      postIds = postIds.filter(it => it != id);
      isAdd = false;
    } else {
      postIds.push(id)
    };
    result.love_post = postIds;
    let isLove = postIds.includes(id) ? true : false;
    this.setData({ userInfo: result, isLove: isLove });
    await userEdit({ id: this.data.userInfo.id, love_post: JSON.stringify(postIds) });
    await editLove({ id: this.data.postData[0].id, isAdd: isAdd });
    this.getDetails(this.data.postData[0].id, false, false);
  },
  // 获取详情
  async getDetails(id, flag, isAddNum) {
    if (flag) {
      wx.showLoading();
    };
    const { result } = await postDetails({ id, isAddNum: isAddNum, })
    this.setData({ postData: result });
    this.getComment();
    wx.hideLoading();
  },
  async onLoad(options) {
    let postId = parseInt(options.id);
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo.id) {
      const { result: res } = await userList({ id: userInfo.id });
      let result = res[0];
      let postIds = result.love_post ? JSON.parse(result.love_post) : [];
      result.love_post = postIds;
      let isLove = postIds.includes(postId) ? true : false;
      this.setData({ userInfo: result, isLove: isLove });
    };
    this.getDetails(postId, true, true);
  },
  // 去私信
  goChat(e) {
    const token = wx.getStorageSync('token') || '';
    if (!token) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    let { receiver_id } = e.currentTarget.dataset;;
    const user_id = wx.getStorageSync('userInfo').id;
    if (user_id == receiver_id) {
      wx.showToast({
        title: '不能私信自己哦',
        icon: 'error'
      });
      return;
    }
    wx.navigateTo({
      url: '/views/chat/index' + '?receiver_id=' + receiver_id,
    });
  },
})