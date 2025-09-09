import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Product App</h1>
        <Link to="/" className="hover:underline">Home</Link>
      </div>
    </nav>
  );
};

export default Navbar;
