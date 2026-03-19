import http from '../http/index';
export const chatListAdd = (data) => {
  return http({
    url: "/chat/list/add",
    data,
  });
};
export const chatListList= (data) => {
  return http({
    url: "/chat/list/list",
    data,
  });
};
export const chatListDelete= (data) => {
  return http({
    url: "/chat/list/delete",
    data,
  });
};
export const chatListEdit= (data) => {
  return http({
    url: "/chat/list/edit",
    data,
  });
};