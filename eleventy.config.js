export default function (config) {
  // Pass-through images
  config.addPassthroughCopy("./src/images");

  // Add pages collection
  config.addCollection("pages", function (collections) {
    return collections.getFilteredByTag("page").sort(function (a, b) {
      return a.data.order - b.data.order;
    });
  });

  return {
    markdownTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "public"
    },
  };
};
