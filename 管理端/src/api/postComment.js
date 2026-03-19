import http from '@/http/index';

export const del = (data) => {
    return http({
        url: "/post/comment/delete",
        method: "post",
        data,
    });
};

export const details = (data) => {
    return http({
        url: "/post/comment/details",
        method: "post",
        data,
    });
};