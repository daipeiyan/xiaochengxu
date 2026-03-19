import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/apply/add",
    data,
  });
};
export const list = (data) => {
  return http({
    url: "/apply/list",
    data,
  });
};

export const listUser = (data) => {
  return http({
    url: "/apply/list/user",
    data,
  });
};

