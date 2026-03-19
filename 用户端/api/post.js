import http from '../http/index';
export const add = (data) => {
  return http({
    url: "/post/add",
    data,
  });
};
export const list = (data) => {
  return http({
    url: "/post/list",
    data,
  });
};
export const del = (data) => {
  return http({
    url: "/post/delete",
    data,
  });
};
export const edit = (data) => {
  return http({
    url: "/post/edit",
    data,
  });
};

export const details = (data) => {
  return http({
    url: "/post/details",
    data,
  });
};

export const editLove = (data) => {
  return http({
    url: "/post/editLove",
    data,
  });
};
