import http from '../http/index';
export const activityCommentAdd = (data) => {
  return http({
    url: "/activity/comment/add",
    data,
  });
};
export const activityCommentDel = (data) => {
  return http({
    url: "/activity/comment/delete",
    data,
  });
};
export const activityCommentEdit = (data) => {
  return http({
    url: "/activity/comment/edit",
    data,
  });
};

export const activityCommentDetails = (data) => {
  return http({
    url: "/activity/comment/details",
    data,
  });
};