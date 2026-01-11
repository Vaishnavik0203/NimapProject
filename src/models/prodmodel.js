let db = require("../../db.js");

/* =======================
   SAVE PRODUCT
======================= */
exports.saveProd = (product_name, category_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO products (product_name, category_id) VALUES (?, ?)",
      [product_name, category_id],
      (err, result) => {
        if (err) {
          console.log(err);
          reject("Product Not Saved");
        } else {
          resolve("Product Saved Successfully");
        }
      }
    );
  });
};

/* =======================
   GET ALL PRODUCTS
======================= */
exports.getAllProd = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT 
         p.product_id,
         p.product_name,
         c.category_id,
         c.category_name
       FROM products p
       JOIN categories c 
       ON p.category_id = c.category_id`,
      (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      }
    );
  });
};

/* =======================
   UPDATE PRODUCT
======================= */
exports.upsave = (id, product_name, category_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE products SET product_name=?, category_id=? WHERE product_id=?",
      [product_name, category_id, id],
      (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve("Updated Successfully");
        }
      }
    );
  });
};

/* =======================
   DELETE PRODUCT
======================= */
exports.delById = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM products WHERE product_id=?",
      [id],
      (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve("Deleted Successfully");
        }
      }
    );
  });
};

// Get products with pagination
exports.getProdPage = (page, pageSize) => {
  const offset = (page - 1) * pageSize;
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT p.product_id, p.product_name, c.category_id, c.category_name
       FROM products p
       JOIN categories c ON p.category_id = c.category_id
       LIMIT ? OFFSET ?`,
      [pageSize, offset],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

// Get total count for pagination
exports.getProdCount = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT COUNT(*) AS total FROM products", (err, result) => {
      if (err) reject(err);
      else resolve(result[0].total);
    });
  });
};

