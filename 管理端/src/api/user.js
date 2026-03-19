import http from '@/http';
export const add = (data) => {
    return http({
        url: "/user/add",
        method: "post",
        data,
    });
};
export const list = (data) => {
    return http({
        url: "/user/list",
        method: "post",
        data,
    });
};
export const list1 = (data) => {
    return http({
        url: "/user/list1",
        method: "post",
        data,
    });
};
export const del = (data) => {
    return http({
        url: "/user/delete",
        method: "post",
        data,
    });
};
export const edit = (data) => {
    return http({
        url: "/user/edit",
        method: "post",
        data,
    });
};

export const login = (data) => {
    return http({
        url: "/user/login",
        method: "post",
        data,
    });
};