import http from '../http/index';
export const list = (data) => {
  return http({
    url: "/news/list",
    data,
  });
};

