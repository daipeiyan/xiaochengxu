import http from '@/http';
export const add = (data) => {
    return http({
        url: "/announcement/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/announcement/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/announcement/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/announcement/edit",
        method: "post",
        data,
    });
};

