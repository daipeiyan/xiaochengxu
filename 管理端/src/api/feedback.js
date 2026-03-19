import http from '@/http';
export const add = (data) => {
    return http({
        url: "/feedback/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/feedback/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/feedback/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/feedback/edit",
        method: "post",
        data,
    });
};

