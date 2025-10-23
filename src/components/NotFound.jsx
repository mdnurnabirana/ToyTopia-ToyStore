import notFoundImg from "../assets/notfound.png";

const NotFound = () => {
  return (
    <div className="max-w-11/12 mx-auto flex flex-col justify-center items-center min-h-screen">
      <p className="text-secondary text-center text-3xl font-semibold mb-6">
        Toy not found!
      </p>
      <img 
        src={notFoundImg} 
        alt="Items Not Found" 
        className="h-64 sm:h-80 md:h-96 object-contain" 
      />
    </div>
  );
};

export default NotFound;