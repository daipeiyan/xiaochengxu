import http from '@/http';
export const add = (data) => {
    return http({
        url: "/news/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/news/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/news/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/news/edit",
        method: "post",
        data,
    });
};

