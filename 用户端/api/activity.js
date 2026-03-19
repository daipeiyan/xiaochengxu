import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/activity/add",
    data,
  });
};
export const list = (data) => {
  return http({
    url: "/activity/list",
    data,
  });
};
export const del = (data) => {
  return http({
    url: "/activity/delete",
    data,
  });
};
export const recommendList = (data) => {
  return http({
    url: "/activity/recommend",
    data,
  });
};
