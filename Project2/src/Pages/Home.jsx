import Card2 from"../Components/Card2";
import Mercedes from "../assets/Mercedes.jpg";
import BMW from "../assets/BMW.jpg";
import Audi from "../assets/Audi.jpg";

import "../pages/Home.css";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="home">
      <div>
        <Link to={"/Mercedes"} >
          <Card2 src={Mercedes} title={"Mercedes"}/>
        </Link>
      </div>
      <div>
        <Link to={"/BMW"}>
          <Card2 src={BMW} title={"BMW"} />
        </Link>
      </div>
      -
      <div>
        <Link to={"/Audi"}>
          <Card2 src={Audi} title={"Audi"} />
        </Link>
      </div>
      <div>
     
      </div>
    </div>
  );
};
export default Home;
