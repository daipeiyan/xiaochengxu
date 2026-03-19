import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/carousel/add",
    data,
  });
};
export const list = (data) => {
  return http({
    url: "/carousel/list",
    data,
  });
};
export const del = (data) => {
  return http({
    url: "/carousel/delete",
    data,
  });
};

