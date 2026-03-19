import http from "@/http/index.js";
export const code = () => {
    return http({
        url: "/code",
        method: "post",
    });
};