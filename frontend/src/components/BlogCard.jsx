import { Link } from "react-router-dom";

const BlogCard = ({
  id,
  title,
  category,
  image,
  author_name,
  author_image,
  date,
}) => {
  return (
    <div className="border-1 border-gray-300 shadow-md p-3 rounded-md">
      <Link to={`/blog/${id}`}>
        <img
          src={`http://localhost:4000/images/${image}`}
          alt={title || "blog image"}
          className="flex items-center justify-center w-full mx-auto cursor-pointer transform duration-300 hover:scale-105"
        />
      </Link>

      <p className="text-[#4B6BFB] font-semibold my-3">
        {category || "Uncategorized"}
      </p>

      <h1 className="text-xl font-bold">{title || "Untitled Blog"}</h1>

      <div className="flex flex-wrap gap-3 items-center my-3">
        <img
          className="w-8 h-8 rounded-full object-cover"
          src={`http://localhost:4000/images/${author_image}`}
          alt={author_name || "author"}
        />
        <p className="text-lg font-bold text-gray-600">
          {author_name || "Anonymous"}
        </p>
        <p className="text-sm text-gray-500">
          {date
            ? new Date(date).toLocaleDateString("en-US", {
                month: "long",
                day: "2-digit",
                year: "numeric",
              })
            : "Unknown date"}
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
