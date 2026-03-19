import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/club/add",
    data,
  });
};
export const list = (data) => {
  return http({
    url: "/club/list",
    data,
  });
};
export const del = (data) => {
  return http({
    url: "/club/delete",
    data,
  });
};

