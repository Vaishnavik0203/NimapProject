let prodmod = require("../models/prodmodel.js");
let catModel = require("../models/categoryModel.js");


// productctrl.js
exports.homePage = (req, res) => {
  res.render("Home.ejs");
};

/* ======================
   NEW PRODUCT PAGE
====================== */
exports.newProd = (req, res) => {
  catModel.getAllCategories()
    .then(categories => {
      res.render("AddProd.ejs", { msg: "", categories });
    });
};

/* ======================
   SAVE PRODUCT
====================== */
exports.saveProd = (req, res) => {
  let { product_name, category_id } = req.body;

  prodmod.saveProd(product_name, category_id)
    .then(msg => res.redirect("/viewProd"))
    .catch(err => res.send(err));
};

/* ======================
   VIEW PRODUCTS
====================== */
exports.getAllProd = (req, res) => {
  prodmod.getAllProd()
    .then(result => {
      res.render("ViewProd.ejs", { prodList: result });
    })
    .catch(err => res.send(err));
};

/* ======================
   UPDATE PRODUCT PAGE
====================== */
exports.UpdateProd = (req, res) => {
  let { id, product_name, category_id } = req.query;

  Promise.all([
    catModel.getAllCategories()
  ]).then(([categories]) => {
    res.render("UpdateProd.ejs", {
      id,
      product_name,
      category_id,
      categories,
      msg: ""
    });
  });
};

/* ======================
   UPDATE PRODUCT SAVE
====================== */
exports.upsave = (req, res) => {
  let { id, product_name, category_id } = req.body;

  prodmod.upsave(id, product_name, category_id)
    .then(() => res.redirect("/viewProd"))
    .catch(err => res.send(err));
};

/* ======================
   DELETE PRODUCT
====================== */
exports.delProd = (req, res) => {
  let id = req.query.id;

  prodmod.delById(id)
    .then(() => res.redirect("/viewProd"))
    .catch(err => res.send(err));
};

exports.getAllProd = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = 10;

  try {
    const total = await prodmod.getProdCount();
    const prodList = await prodmod.getProdPage(page, pageSize);

    const totalPages = Math.ceil(total / pageSize);

    res.render("ViewProd.ejs", {
      prodList,
      currentPage: page,
      totalPages
    });
  } catch (err) {
    res.send(err);
  }
};

