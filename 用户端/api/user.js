import http from '../http/index';
export const login = (data) => {
  return http({
    url: "/user/login",
    data,
  });
};

export const list = (data) => {
  return http({
    url: "/user/list",
    data,
  });
};
export const edit = (data) => {
  return http({
    url: "/user/edit",
    data,
  });
};
export const userGetOpeind = (data) => {
  return http({
    url: "/user/getOpenId",
    data,
  });
};