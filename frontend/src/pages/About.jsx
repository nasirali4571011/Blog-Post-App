import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="p-6 md:p-10">
      <h1 className="text-center text-3xl md:text-4xl uppercase font-bold my-8 text-gray-800">
        About Us
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Text */}
        <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-2xl md:w-1/2 cursor-pointer">
          Welcome to <span className="text-amber-600 font-semibold">ByteBlog</span>,
          your go-to platform for insightful articles on technology, lifestyle,
          and beyond. Our mission is to share knowledge and inspire creativity
          through engaging and well-researched content. Whether you're a tech
          enthusiast, a passionate writer, or someone looking for inspiration,
          we've got something for you!
        </p>

        {/* Image */}
        <div className="w-full md:w-1/2">
          <img
            className="rounded-2xl w-full object-cover shadow-md"
            src={assets.about}
            alt="about"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
