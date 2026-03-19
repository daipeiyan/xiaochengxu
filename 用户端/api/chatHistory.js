import http from '../http/index';
export const chatHistoryAdd = (data) => {
  return http({
    url: "/chat/history/add",
    data,
  });
};
export const chatHistoryList= (data) => {
  return http({
    url: "/chat/history/list",
    data,
  });
};
export const chatHistoryDelete= (data) => {
  return http({
    url: "/chat/history/delete",
    data,
  });
};
export const chatHistoryEdit= (data) => {
  return http({
    url: "/chat/history/edit",
    data,
  });
};