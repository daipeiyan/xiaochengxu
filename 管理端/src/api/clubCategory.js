import http from '@/http';
export const add = (data) => {
    return http({
        url: "/club/category/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/club/category/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/club/category/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/club/category/edit",
        method: "post",
        data,
    });
};

