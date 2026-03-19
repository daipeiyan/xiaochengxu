import http from '@/http';
export const add = (data) => {
    return http({
        url: "/carousel/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/carousel/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/carousel/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/carousel/edit",
        method: "post",
        data,
    });
};

