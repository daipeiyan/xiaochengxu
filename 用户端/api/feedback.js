import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/feedback/add",
    data,
  });
};
export const list = (data) => {
  return http({
    url: "/feedback/list",
    data,
  });
};

