import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const SingleBlog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSingleBlog = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/blog/${id}`);
      setBlog(res.data.blog);
    } catch (error) {
      toast.error("Blog not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchSingleBlog();
    }
  }, [id]);

  if (loading) return <p className="text-center py-20">Loading blog...</p>;

  if (!blog) return <p className="text-center text-red-500">Blog not found.</p>;

  return (
    <div className="rounded-md border border-gray-200 p-5 max-w-3xl mx-auto py-8 flex flex-col gap-4">
      {blog.image && (
        <img
          className="rounded w-full max-h-[400px] object-cover"
          src={`http://localhost:4000/images/${blog.image}`}
          alt={blog.title}
        />
      )}
      <h1 className="text-2xl font-bold text-gray-800">{blog.title}</h1>
      <p className="text-blue-600 font-semibold">{blog.category}</p>
      <p className="text-gray-700 leading-6">{blog.description}</p>

      {blog.author && (
        <div className="flex items-center gap-3 mt-4">
          <img
            className="w-10 h-10 rounded-full object-cover"
            src={`http://localhost:4000/images/${blog.author.image}`}
            alt={blog.author.name}
          />
          <p className="font-semibold text-gray-800">{blog.author.name}</p>
        </div>
      )}

      <p className="text-sm text-gray-500">
        {new Date(blog.createdAt).toLocaleDateString("en-US", {
          month: "long",
          day: "2-digit",
          year: "numeric",
        })}
      </p>
    </div>
  );
};

export default SingleBlog;
