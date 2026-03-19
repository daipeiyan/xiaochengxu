import http from '../http/index';
export const list = (data) => {
  return http({
    url: "/announcement/list",
    data,
  });
};

