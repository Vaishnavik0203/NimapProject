let db = require("../../db.js");

exports.addCategory = (category_name) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO categories (category_name) VALUES (?)",
      [category_name],
      (err) => {
        if (err) reject(err);
        else resolve("Category added successfully");
      }
    );
  });
};

exports.getAllCategories = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM categories", (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

exports.deleteCategory = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM categories WHERE category_id=?",
      [id],
      (err) => {
        if (err) reject(err);
        else resolve("Deleted");
      }
    );
  });
};

