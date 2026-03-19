const globalData = getApp().globalData;
import { activityCommentAdd, activityCommentDetails, activityCommentDel } from '../../../api/activityComment';
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    activityId: {
      type: Number,
      value: 0
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    globalData,
    commentData: [],
    show: false,
    content: '',
    item: '',
    num: '',
    place: '说点什么。。。',
  },
  observers: {
    // 监听 activityId 变化，当 activityId 改变时重新获取评论
    'activityId': function (activityId) {
      if (activityId) {
        this.getComment();
      }
    }
  },
  /**
   * 组件的方法列表
   */
  methods: {
    // 长按删除自己的评论
    onLongPress(event) {

      let { item } = event.currentTarget.dataset;
      let that = this;
      let userInfo = wx.getStorageSync('userInfo');
      if (item.user_id != userInfo.id) {
        return;
      }
      wx.showModal({
        title: '删除',
        content: '确认删除吗',
        complete: async (res) => {
          if (res.confirm) {
            wx.hideLoading();
            await activityCommentDel({ id: item.id });
            wx.hideLoading();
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
        params.post_id = this.properties.activityId
      };
      await activityCommentAdd(params);
      wx.showToast({
        title: '评论成功',
        icon: 'success'
      });
      this.setData({ loading: false, content: '', show: false, item: '' });
      this.getComment();
    },
    // 获取评论
    async getComment() {
      const { result } = await activityCommentDetails({ post_id: this.properties.activityId })
      this.setData({ commentData: result });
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
  },
})