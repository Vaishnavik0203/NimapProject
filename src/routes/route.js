let express = require("express");
let router = express.Router();

let prodctrl = require("../controller/productctrl");
let catctrl = require("../controller/categoryCtrl");

// HOME
router.get("/", prodctrl.homePage);

// CATEGORY
router.get("/newCategory", catctrl.newCategoryPage);
router.post("/addCategory", catctrl.saveCategory);
router.get("/viewCategory", catctrl.viewCategory);
router.get("/delCategory", catctrl.delCategory);


// PRODUCT
router.get("/newprod", prodctrl.newProd);
router.post("/addprod", prodctrl.saveProd);
router.get("/viewProd", prodctrl.getAllProd);
router.get("/delprod", prodctrl.delProd);
router.get("/upprod", prodctrl.UpdateProd);


module.exports = router;
