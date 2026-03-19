import http from '../http/index';
export const browsingHistoryAdd = (data) => {
  return http({
    url: "/browsing/history/add",
    data,
  });
};

