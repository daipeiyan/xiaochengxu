import http from '@/http/index';
export const add = (data) => {
    return http({
        url: "/post/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/post/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/post/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/post/edit",
        method: "post",
        data,
    });
};

export const details = (data) => {
    return http({
        url: "/post/details",
        method: "post",
        data,
    });
};

export const editLove = (data) => {
    return http({
        url: "/post/editLove",
        method: "post",
        data,
    });
};
