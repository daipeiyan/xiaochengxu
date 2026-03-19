import { chatListList } from '../../api/chatList';
import { list as userList } from '../../api/user';
import io from '../../tool/socket.js';
const globalData = getApp().globalData;
let socket = '';
Page({
  data: {
    userInfo: '',
    listData: [],
    roomIds: [],
    globalData
  },
  // 去聊天
  goChat(e) {
    let item = e.currentTarget.dataset.item;
    let receiver_id;
    if (item.user_a == this.data.userInfo.id) {
      receiver_id = item.user_b
    };
    if (item.user_b == this.data.userInfo.id) {
      receiver_id = item.user_a
    };
    wx.navigateTo({
      url: '/views/chat/index' + '?receiver_id=' + receiver_id,
    });
  },
  //连接socket
  ws() {
    // 连接到服务器
    const url = globalData.URL.replace('http', 'ws');
    socket = io(url, { transports: ['websocket'] });
    // 监听连接成功事件
    socket.on('connect', () => {
      console.log('连接成功');
    });
    // 接收消息
    socket.on('chat content', async ({ content, sender_id, receiver_id, send_time }) => {
      if (!content) return;
      const tempData = this.data.listData;
      tempData.forEach((item) => {
        const sortedIds = [item.user_a, item.user_b].sort().join("-");
        const temp = [sender_id, receiver_id].sort().join("-");
        if (sortedIds == temp) {
          item.last_content = content;
          item.last_send_time = send_time;
        }
      });
      this.setData({
        listData: tempData,
      });
    });
    socket.on('chat all', async ({ content, sender_id, receiver_id, send_time }) => {
      if (!content) return;
      if (this.data.userInfo.id != receiver_id) return;
      const sortedIds = [sender_id, receiver_id].sort().join("-");
      const tempRoom = this.data.roomIds
      if (tempRoom.includes(sortedIds)) {
        return;
      };
      tempRoom.push(sortedIds);
      socket.emit("joinRoom", sortedIds); // 加入房间
      const tempData = this.data.listData;
      let msg;
      if (sender_id == this.data.userInfo.id) {
        const { result } = await userList({ id: receiver_id })
        msg = result[0];
      };
      if (receiver_id == this.data.userInfo.id) {
        const { result } = await userList({ id: sender_id })
        msg = result[0];
      };
      tempData.unshift({ last_content: content, user_a: sender_id, user_b: receiver_id, last_send_time: send_time, msg });
      this.setData({ listData: tempData, roomIds: tempRoom })
    });
    // 断开连接
    socket.on('disconnect', () => {
      console.log('断开连接');
    });
  },
  async onShow() {
    const token = wx.getStorageSync('token') || '';
    if (!token) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return
    };
    try {
      wx.showLoading();
      const userInfo = wx.getStorageSync('userInfo');
      const { result } = await chatListList({ user_id: userInfo.id });
      const temp = await Promise.all(result.map(async (item) => {
        if (item.user_a == userInfo.id) {
          const { result: res } = await userList({ id: item.user_b })
          item.msg = res[0];
        };
        if (item.user_b == userInfo.id) {
          const { result: res } = await userList({ id: item.user_a })
          item.msg = res[0];
        };
        return item;
      }));
      this.setData({
        listData: temp,
        userInfo: userInfo
      });
      this.ws();
      const ids = [];
      temp.forEach((item) => {
        const sortedIds = [item.user_a, item.user_b].sort().join("-");
        ids.push(sortedIds);
        socket.emit("joinRoom", sortedIds); // 加入房间
      });
      this.setData({ roomIds: ids })
    } catch (error) {
    } finally {
      wx.hideLoading();
    }
  },

  onHide() {
    if (socket) {
      socket.disconnect();
      console.log('Disconnected from server');
    }
  },
})