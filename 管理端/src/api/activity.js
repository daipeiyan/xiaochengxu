import http from '@/http';
export const add = (data) => {
    return http({
        url: "/activity/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/activity/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/activity/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/activity/edit",
        method: "post",
        data,
    });
};

