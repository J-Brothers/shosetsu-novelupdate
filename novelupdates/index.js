module.exports = {
    id: "novelupdates",
    name: "Novel Updates",
    version: "1.0.0",
    lang: "en",
    baseUrl: "https://www.novelupdates.com",

    search: async function(query) {
        const url = `${this.baseUrl}/?s=${encodeURIComponent(query)}&post_type=seriesplans`;
        const doc = await fetchDocument(url);
        const results = [];

        for (const item of doc.querySelectorAll(".search_main_box_nu")) {
            const titleEl = item.querySelector(".search_title > a");
            if (titleEl) {
                results.push({
                    title: titleEl.textContent.trim(),
                    link: titleEl.href
                });
            }
        }
        return results;
    },

    fetchNovel: async function(url) {
        const doc = await fetchDocument(url);
        const title = doc.querySelector("h1")?.textContent?.trim() || "Unknown Title";
        const description = doc.querySelector("#editdescription")?.textContent?.trim() || "No description";
        return {
            title,
            summary: description,
            url
        };
    },

    fetchChapters: async function() {
        return []; // Not supported, NU does not host chapters
    },

    fetchContent: async function(url) {
        return {
            type: "redirect",
            link: url
        };
    }
};