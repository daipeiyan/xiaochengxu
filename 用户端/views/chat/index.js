import io from '../../tool/socket.js';
import dayjs from '../../tool/day.js';
import { chatHistoryAdd, chatHistoryList } from '../../api/chatHistory';
import { chatListEdit, chatListAdd, chatListList } from '../../api/chatList';
import { list as userList } from '../../api/user';
let globalData = getApp().globalData;
let socket = '';
Page({
  data: {
    messageData: [],
    content: "",
    sender_id: 3,
    receiver_id: 4,
    bottomViewId: 0,
    viewHeight: 100,
    s_msg: {},
    r_msg: {},
    globalData,
    bottom: 0
  },
  scrollToInput(event) {
    console.log(event.detail.height);
    this.setData({
      bottom: event.detail.height
    });
  },
  // 获取聊天记录
  async getMessage() {
    wx.showLoading();
    const { result } = await chatHistoryList({ sender_id: this.data.sender_id, receiver_id: this.data.receiver_id });
    this.setData({
      messageData: result,
      bottomViewId: `item${result.length - 1}`
    });
    wx.hideLoading();
  },
  // 发送消息
  async sendMsg() {
    if (!this.data.content) return;
    const send_time = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const obj = { sender_id: this.data.sender_id, receiver_id: this.data.receiver_id, content: this.data.content, send_time }
    this.setData({
      messageData: [...this.data.messageData, obj]
    });
    this.setData({
      bottomViewId: `item${this.data.messageData.length - 1}`
    });
    socket.emit('contact', obj);
    await chatHistoryAdd({
      sender_id: this.data.sender_id, receiver_id: this.data.receiver_id, content: this.data.content,
      send_time: send_time
    })
    this.setData({ content: '' });
    this.save();
  },
  // 

  ws() {
    // 连接到服务器
    const url = globalData.URL.replace('http', 'ws');
    socket = io(url, { transports: ['websocket'] });
    // 监听连接成功事件
    socket.on('connect', () => {
      console.log('连接成功');
    });
    socket.emit('contact', { sender_id: this.data.sender_id, receiver_id: this.data.receiver_id });
    // 接收消息
    socket.on('chat content', ({ content, sender_id, receiver_id, send_time }) => {
      if (!content) return
      this.setData({
        messageData: [...this.data.messageData, { sender_id, receiver_id, content, send_time }],
        bottomViewId: `item${this.data.messageData.length - 1}`
      });
      this.setData({
        bottomViewId: `item${this.data.messageData.length - 1}`
      });
      // 处理接收到的消息
    });
    // 断开连接
    socket.on('disconnect', () => {
      console.log('断开连接');
    });
  },
  async onLoad(options) {
    const userInfo = wx.getStorageSync('userInfo') || '';
    this.setData({
      sender_id: userInfo.id,
      receiver_id: options.receiver_id
    });
    wx.getSystemInfo({
      success: res => {
        // 获取页面高度
        const pageHeight = res.windowHeight;
        // 计算页面高度减去100px的高度
        const newHeight = pageHeight - 72;
        // 将计算结果设置为页面数据，以便在 WXML 文件中使用
        this.setData({
          viewHeight: newHeight
        });
      }
    });

    const { result: res } = await userList({ id: userInfo.id });
    const { result } = await userList({ id: options.receiver_id });
    wx.setNavigationBarTitle({
      title: result[0].nickname,
    })
    this.setData({ s_msg: res[0], r_msg: result[0] })
    this.getMessage();
    this.ws();
  },
  // 
  async save() {
    // 保存最后一天聊天记录
    // 查询两个人的聊天是否保存在消息列表

    const { result } = await chatListList({ sender_id: this.data.sender_id, receiver_id: this.data.receiver_id });
    // 如果没有保存并且有聊天记录 添加最后一天聊天内容和时间
    if (result.length == 0 && this.data.messageData.length != 0) {
      const lastData = this.data.messageData[this.data.messageData.length - 1];
      await chatListAdd({
        user_a: this.data.sender_id, user_b: this.data.receiver_id, last_content: lastData.content,
        last_send_time: lastData.send_time
      });
      return;
    };
    // 如果有保存，更新最后一天聊天内容和时间
    if (this.data.messageData.length != 0) {
      const lastData = this.data.messageData[this.data.messageData.length - 1];
      await chatListEdit({
        id: result[0].id, last_content: lastData.content,
        last_send_time: lastData.send_time
      });
    }
  },
  // 页面卸载
  onUnload() {
    if (socket) {
      socket.disconnect();
      console.log('Disconnected from server');
    }
  }
});