import { IoIosSearch } from "react-icons/io";

const SearchTask = () => {
  return (
    <div>
      <form>
        <div className="flex">
          <div className="relative overflow-hidden rounded-md text-gray-600 w-[440px]">
            <input
              type="search"
              id="search-dropdown"
              className="z-20 block w-full border rounded-md px-4 py-2 pr-10 focus:outline-none"
              placeholder="Search Task"
              required
            />
            <button
              type="submit"
              className="absolute top-0 h-full text-white right-4"
            >
              <IoIosSearch className="text-xl text-gray-400" />
              <span className="sr-only">Search</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchTask;
