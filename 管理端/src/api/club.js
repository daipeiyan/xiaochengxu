import http from '@/http';
export const add = (data) => {
    return http({
        url: "/club/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/club/list",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/club/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/club/edit",
        method: "post",
        data,
    });
};

export const clubAddAdmin = (data) => {
    return http({
        url: "/club/admin/add",
        method: "post",
        data,
    });
};

export const login = (data) => {
    return http({
        url: "/club/admin/login",
        method: "post",
        data,
    });
};

export const clubEditAdmin = (data) => {
    return http({
        url: "/club/admin/edit",
        method: "post",
        data,
    });
};