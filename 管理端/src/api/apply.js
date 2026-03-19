import http from '@/http';
export const add = (data) => {
    return http({
        url: "/apply/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/apply/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/apply/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/apply/edit",
        method: "post",
        data,
    });
};

