const globalUrl = import.meta.env.VITE_BASE_URL;
// 去掉相同前缀
export const delRichText = (richText) => {
    let regex = /<img(.*?)src="([^"]+)"(.*?)>/g;
    let prefixToRemove = globalUrl;
    // 替换图片标签中的相同前缀
    let modifiedRichText = richText.replace(regex, function (match, p1, p2, p3) {
        let currentSrc = p2;
        // 移除相同前缀
        let newSrc = currentSrc.startsWith(prefixToRemove) ? currentSrc.slice(prefixToRemove.length) : currentSrc;
        return '<img' + p1 + 'src="' + newSrc + '"' + p3 + '>';
    });

    return modifiedRichText;
};

// 添加相同前缀
export const addPrefixToRichText = (richText) => {
    let regex = /<img(.*?)src="([^"]+)"(.*?)>/g;
    let prefixToAdd = globalUrl
    // 替换图片标签中的 src 属性，添加相同前缀
    let modifiedRichText = richText.replace(regex, function (match, p1, p2, p3) {
        let currentSrc = p2;
        // 添加相同前缀
        let newSrc = prefixToAdd + currentSrc;
        if (!currentSrc.includes('public')) {
            newSrc = currentSrc;
        };
        return '<img' + p1 + 'src="' + newSrc + '"' + p3 + '>';
    });
    return modifiedRichText;
};