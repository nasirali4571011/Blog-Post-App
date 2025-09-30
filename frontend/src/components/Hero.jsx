import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="my-10 flex justify-center items-center flex-col">
      <p className="bg-amber-100 border-amber-400 border-1 text-sm text-amber-600 my-3 rounded-2xl px-4">
        New featured
      </p>

      <h1 className="text-3xl sm:text-5xl lg:text-7xl w-[90%] sm:w-3/4 lg:w-1/2 text-center">
        Your own <span className="text-amber-600 font-semibold ">blogging</span> plateform.
      </h1>

      <div className="mt-10">
        <p className="text-center w-[90%] sm:w-3/4 lg:w-1/2 mx-auto text-base sm:text-lg text-gray-700">
          This is your space to think out loud, to share what matters, and to write without filters.
          Whether it's one word or a thousand, your story starts right here.
        </p>

        {/* CTA Button with Link to Login */}
        <div className="mt-6 flex justify-center">
          <Link to="/dashboard">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-full transition duration-300">
              Start Writing
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
