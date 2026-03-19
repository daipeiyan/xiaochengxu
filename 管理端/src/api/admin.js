import http from '@/http/index';
export const login = (data) => {
    return http({
        url: "/admin/login",
        method: "post",
        data,
    });
};

export const edit = (data) => {
    return http({
        url: "/admin/edit",
        method: "post",
        data,
    });
};

export const presidentLogin = (data) => {
    return http({
        url: "/admin/presidentLogin",
        method: "post",
        data,
    });
};
export const generalLogin = (data) => {
    return http({
        url: "/admin/generalLogin",
        method: "post",
        data,
    });
};
