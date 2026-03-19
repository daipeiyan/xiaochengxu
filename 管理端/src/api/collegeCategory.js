import http from '@/http';
export const add = (data) => {
    return http({
        url: "/college/category/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/college/category/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/college/category/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/college/category/edit",
        method: "post",
        data,
    });
};

