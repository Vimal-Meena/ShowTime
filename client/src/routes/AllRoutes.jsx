import { Route, Routes } from "react-router-dom";
import Home from "../home/Home";
import MovieDetails from "../MovieDetail/MovieDetails";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/movie/:id' element={<MovieDetails />} />
    </Routes>
  );
};
export default AllRoutes;
