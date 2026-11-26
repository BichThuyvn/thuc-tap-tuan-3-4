const { HtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  // Copy trực tiếp các thư mục tài nguyên tĩnh sang thư mục build (_site)
  eleventyConfig.addPassthroughCopy("dist");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("videos");

  return {
    // pathPrefix: "/thuc-tap-tuan-3-4/",
    dir: {
      input: ".", // Thư mục gốc chứa source code
      includes: "_includes", // Nơi để các component/layout tái sử dụng
      output: "_site", // Thư mục chứa web hoàn chỉnh sau khi 11ty build
    },
  };
};
