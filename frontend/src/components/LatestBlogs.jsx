import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";
import axios from "axios";

const LatestBlogs = () => {
  const [blogData, setBlogData] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:4000/blog/all");
        setBlogData(res.data.blogs);
      } catch (error) {
        console.error("Failed to fetch blogs", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div>
      <h1 className="text-3xl my-3 text-gray-700 font-bold text-center sm:text-start">
        Latest Blogs
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-3 sm:px-4">
        {blogData
          .slice(-10)
          .reverse()
          .map((blog) => (
            <BlogCard
              key={blog._id}
              id={blog._id}
              title={blog.title}
              image={blog.image}
              category={blog.category}
              author_name={blog.author?.name}
              author_image={blog.author?.image}
              date={blog.createdAt}
            />
          ))}
      </div>
    </div>
  );
};

export default LatestBlogs;
