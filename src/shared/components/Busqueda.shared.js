import React from 'react';
import { FaSearch } from 'react-icons/fa';

const Busqueda = ({ handleSearch, searchTerm, setSearchTerm }) => {
  return (
    <form 
      onSubmit={(e) => {
        e.preventDefault();
        handleSearch();
      }} 
      className="flex items-stretch bg-white rounded-full overflow-hidden shadow-sm"
    >
      <input
        type="text"
        placeholder="Buscar..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border-none outline-none bg-transparent px-4 py-2 text-sm w-[150px]"
      />
      <button
        type="submit"
        className="bg-gray-600 border-none cursor-pointer px-4 text-white flex items-center justify-center hover:bg-gray-700"
      >
        <FaSearch />
      </button>
    </form>
  );
};

export default Busqueda;