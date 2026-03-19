import http from '@/http/index';
export const listNum = (data) => {
    return http({
        url: "/count/listNum",
        method: "post",
        data,
    });
};

export const activityReviewStatus = (data) => {
    return http({
        url: "/count/activityReviewStatus",
        method: "post",
        data,
    });
};
export const topActivityParticipation = (data) => {
    return http({
        url: "/count/topActivityParticipation",
        method: "post",
        data,
    });
};
export const listActivity = (data) => {
    return http({
        url: "/count/listActivity",
        method: "post",
        data,
    });
};