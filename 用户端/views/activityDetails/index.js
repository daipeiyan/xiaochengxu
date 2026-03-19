import { list as activityList } from '../../api/activity';
import { add, listUser } from '../../api/apply';
import { addPrefixToRichText } from '../../tool/index';
import { userGetOpeind, edit as userEdit } from '../../api/user';
import { browsingHistoryAdd } from '../../api/browsingHistory';
let globalData = getApp().globalData;
let tmpid = 'TeLkByDcBZqgbxOTaKXXLmjLSYDuTNl_cUASZ6TEjDw'
Page({
  data: {
    globalData,
    id: null,
    activityData: [],
    show: false,//是否显示详情弹窗
    singUp: false,//是否报名
    showApply: false,//是否显示报名弹窗
    userInfo: {},
    informationArr: [],//报名信息数组
  },
  async getList() {
    try {
      const id = this.data.id;
      wx.showLoading();
      const { result: activityData } = await activityList({ id, isAddNum: true });
      activityData[0].details = addPrefixToRichText(activityData[0].details);
      const currentDate = new Date();
      const deadlineDate = new Date(activityData[0].deadline)
      const timeStamp1 = currentDate.getTime();
      const timeStamp2 = deadlineDate.getTime();
      activityData[0].is_deadline = !(timeStamp1 < timeStamp2);
      const { userInfo } = this.data;
      let singUp = false;
      if (userInfo) {
        const { result } = await listUser({ user_id: userInfo.id, activity_id: id, status: [1, 2] });
        if (result && result.length > 0) {
          singUp = true;
        };
      };
      const information = activityData[0].information ? JSON.parse(activityData[0].information) : [];

      this.setData({
        activityData,
        singUp,
        informationArr: information.map((item) => {
          return { ...item, value: item.type == 1 ? '' : [] }
        })
      });
    } finally {
      wx.hideLoading();
    }
  },
  // 进入详情
  jumpDetails(e) {
    let id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/views/activityDetails/index' + '?id=' + id,
    });
  },
  // 查看详情
  showPopup() {
    this.setData({ show: true });
  },
  // 关闭详情弹窗
  onClose() {
    this.setData({ show: false });
  },
  joinActivity() {
    const activityDetails = this.data.activityData[0];
    if (activityDetails.is_deadline || activityDetails.number - activityDetails.apply_count <= 0) {
      return;
    };
    const { userInfo } = this.data;
    if (!userInfo.id) {
      wx.showToast({
        title: '请登录',
        icon: 'error'
      });
      return;
    };
    // 如果需要填写信息
    if (activityDetails.information) {
      this.setData({ showApply: true });
    } else {
      this.handleAdd();
    }
  },

  // 直接参加活动，不用填写信息
  async handleAdd() {
    const activityDetails = this.data.activityData[0];
    const { userInfo } = this.data;
    const that = this;
    try {
      wx.showLoading();
      const information = that.data.informationArr.map((item) => {
        return {
          ...item, value: item.type == 1 ? item.value : item.value.map(it => {
            return it.url.replace(that.data.globalData.URL, '');
          })
        }
      });
      await add({ user_id: userInfo.id, activity_id: activityDetails.id, information: JSON.stringify(information) });
      that.setData({ showApply: false })
      wx.showModal({
        title: '报名成功',
        content: '是否开启活动开始提醒',
        success(res) {
          if (res.confirm) {
            that.subMsg()
          } else if (res.cancel) {
            that.getList();
          }
        }
      })
    } finally {
      wx.hideLoading();
    }
  },
  // 订阅消息
  subMsg() {
    const that = this;
    wx.requestSubscribeMessage({
      tmplIds: [tmpid],
      success(res) {
        if (res[tmpid] === 'accept') {
          that.getOpenid();
        }
      },
      fail(err) {
        console.log(err);
      }
    })
  },
  // 获取openid 用户唯一标识 给用户推送消息
  getOpenid() {
    const that = this;
    wx.login({
      success: async ({ code }) => {
        const { result } = await userGetOpeind({ code });
        const openid = result.openid;
        await userEdit({ id: that.data.userInfo.id, openid });
        that.getList();
      }
    });

  },
  // 关闭报名弹窗
  onCloseApply() {
    this.setData({ showApply: false })
  },

  onLoad(options) {
    const userInfo = wx.getStorageSync('userInfo') || '';
    this.setData({
      id: options.id,
      userInfo
    });
    this.getList();
    browsingHistoryAdd({ user_id: userInfo.id, activity_id: options.id })
  },
  // 手动更新字段值
  onFieldChange(event) {
    const value = event.detail;
    const { itemIndex } = event.currentTarget.dataset;

    // 创建整个数组的副本
    let informationArr = [...this.data.informationArr];

    // 更新对应项的值
    informationArr[itemIndex].value = value;

    // 设置整个数组
    this.setData({
      informationArr: informationArr
    });
  },
  // 删除图片
  delete(event) {
    const { index } = event.detail; // 删除的图片索引
    const { itemIndex } = event.currentTarget.dataset; // 所在项的索引
    let informationArr = [...this.data.informationArr];
    informationArr[itemIndex].value.splice(index, 1);
    this.setData({
      informationArr
    });
  },
  // 上传图片
  afterRead(event) {
    const { file } = event.detail;
    const { itemIndex } = event.currentTarget.dataset; // 获取所在项的索引
    const token = wx.getStorageSync('token') || '';

    file.forEach(item => {
      wx.uploadFile({
        url: this.data.globalData.URL + '/api/upload',
        header: {
          Authorization: token
        },
        filePath: item.url,
        name: 'file',
        success: ({ data }) => {
          let informationArr = JSON.parse(JSON.stringify(this.data.informationArr));

          // 确保 value 数组存在
          if (!informationArr[itemIndex].value) {
            informationArr[itemIndex].value = [];
          }

          // 添加新图片到对应的项
          informationArr[itemIndex].value.push({
            url: this.data.globalData.URL + JSON.parse(data).result.url
          });
          // 直接设置整个 informationArr
          this.setData({
            informationArr: informationArr
          });
        },
      });
    });
  },
})