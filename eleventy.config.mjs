import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import { EleventyHtmlBasePlugin } from "@11ty/eleventy";

import dateFilter from "./_lib/filters/date.mjs";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyNavigationPlugin);
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  eleventyConfig.addFilter("date", dateFilter);

  eleventyConfig.addPassthroughCopy("src/admin/assets/*");
  eleventyConfig.addPassthroughCopy("src/assets/*");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/main.css");

  return {
    dir: {
      output: "_site",
      input: "src",
    },
  };
}
