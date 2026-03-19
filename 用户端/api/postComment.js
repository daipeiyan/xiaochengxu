import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/post/comment/add",
    data,
  });
};
export const del = (data) => {
  return http({
    url: "/post/comment/delete",
    data,
  });
};
export const edit = (data) => {
  return http({
    url: "/post/comment/edit",
    data,
  });
};

export const details = (data) => {
  return http({
    url: "/post/comment/details",
    data,
  });
};