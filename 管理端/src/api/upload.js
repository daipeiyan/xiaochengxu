import http from '@/http';
// 上传文件
export const upload = (data) => {
  return http({
    url: "/upload",
    method: "post",
    data,
  });
};
