import React from "react";
import { Link } from "react-router-dom";
import CategoryCard from "./CategoryCard";

const CategoryList = ({ categories }) => {
  return (
    <div className="category-list">
      {categories.map((category, idx) => (
        <Link
          key={category.id || idx}
          to={`/wiki/${category.routeLink}`}
          style={{ textDecoration: "none" }}
        >
          <CategoryCard categoryData={category} />
        </Link>
      ))}
    </div>
  );
};

export default CategoryList;
