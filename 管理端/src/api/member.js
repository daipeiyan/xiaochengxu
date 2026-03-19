import http from '@/http';
export const add = (data) => {
    return http({
        url: "/member/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/member/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/member/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/member/edit",
        method: "post",
        data,
    });
};

