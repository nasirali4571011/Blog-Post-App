import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("list");
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: null,
  });

  const [blogs, setBlogs] = useState([]);

  const onChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fileHandler = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const allBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/blog/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBlogs(res.data.blogs);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    allBlogs();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("image", formData.image);

    try {
      const res = await axios.post("http://localhost:4000/blog/create", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message);

      // Reset form
      setFormData({
        title: "",
        category: "",
        description: "",
        image: null,
      });

      allBlogs();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const removeBlog = async (blogId) => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/blog/delete/${blogId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success(res.data.message);
      setBlogs(blogs.filter((blog) => blog._id !== blogId));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-auto">
      {/* Sidebar */}
      <div className="w-full lg:w-64 border border-gray-300 bg-gray-400 text-white p-6">
        <h2 className="text-lg font-semibold mb-6">Dashboard</h2>
        <button
          className={`w-full text-left py-2 px-4 mb-2 rounded ${
            activeTab === "post" ? "bg-orange-500" : "bg-gray-700"
          }`}
          onClick={() => setActiveTab("post")}
        >
          Post a Blog
        </button>
        <button
          className={`w-full text-left py-2 px-4 rounded ${
            activeTab === "list" ? "bg-orange-500" : "bg-gray-700"
          }`}
          onClick={() => setActiveTab("list")}
        >
          List of Blogs
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 sm:p-6">
        {activeTab === "post" ? (
          <div>
            <h2 className="text-xl font-bold mb-4">Post a new blog</h2>
            <form
              onSubmit={submitHandler}
              className="w-full max-w-2xl flex flex-col gap-4"
            >
              <input
                name="title"
                value={formData.title}
                onChange={onChangeHandler}
                type="text"
                placeholder="Title"
                className="border border-gray-300 rounded-md p-2 outline-none w-full"
              />
              <input
                name="category"
                value={formData.category}
                onChange={onChangeHandler}
                type="text"
                placeholder="Category"
                className="border border-gray-300 rounded-md p-2 outline-none w-full"
              />
              <textarea
                name="description"
                value={formData.description}
                onChange={onChangeHandler}
                placeholder="Description"
                className="border border-gray-300 rounded-md p-2 outline-none w-full"
              />
              <div>
                <label className="text-sm text-gray-600 block mb-1">
                  Choose Image
                </label>
                <input
                  onChange={fileHandler}
                  type="file"
                  accept="image/*"
                  className="border border-gray-300 rounded-md p-2 outline-none w-full"
                />
              </div>
              <button className="bg-amber-500 hover:bg-amber-600 text-white w-full rounded-lg border-none cursor-pointer py-2">
                Post Blog
              </button>
            </form>
          </div>
        ) : (
          <div className="p-2 sm:p-4 h-auto">
            <h2 className="text-xl font-semibold mb-4">List of Blogs</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 text-sm sm:text-base">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border px-2 sm:px-4 py-2">Title</th>
                    <th className="border px-2 sm:px-4 py-2">Category</th>
                    <th className="border px-2 sm:px-4 py-2">Image</th>
                    <th className="border px-2 sm:px-4 py-2">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((blog) => (
                    <tr key={blog._id} className="text-center">
                      <td className="border px-2 sm:px-4 py-2">
                        {blog.title}
                      </td>
                      <td className="border px-2 sm:px-4 py-2">
                        {blog.category}
                      </td>
                      <td className="border px-2 sm:px-4 py-2">
                        <img
                          src={`http://localhost:4000/images/${blog.image}`}
                          alt={blog.title}
                          className="w-12 h-12 sm:w-16 sm:h-16 object-cover mx-auto rounded"
                        />
                      </td>
                      <td
                        className="border px-2 sm:px-4 py-2 cursor-pointer text-red-500 font-bold"
                        onClick={() => removeBlog(blog._id)}
                      >
                        X
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
