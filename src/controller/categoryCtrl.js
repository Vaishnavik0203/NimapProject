let catModel = require("../models/categoryModel");

exports.newCategoryPage = (req, res) => {
  res.render("AddCategory.ejs", { msg: "" });
};

exports.saveCategory = (req, res) => {
  let { category_name } = req.body;

  catModel.addCategory(category_name)
    .then(msg => res.render("AddCategory.ejs", { msg }))
    .catch(() => res.render("AddCategory.ejs", { msg: "Error" }));
};

exports.viewCategory = (req, res) => {
  catModel.getAllCategories()
    .then(result => res.render("ViewCategory.ejs", { list: result }))
    .catch(err => res.send(err));
};

exports.delCategory = (req, res) => {
  let id = req.query.id;
  catModel.deleteCategory(id)
    .then(() => res.redirect("/viewCategory"));
};
