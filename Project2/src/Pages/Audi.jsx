import Card from "../Components/Card";
import Audi1 from "../assets/Audii.0.jpg";
import Audi2 from "../assets/Audii.3.webp";
import Audi3 from "../assets/Audii..123.jpg";
import Audi4 from "../assets/Audii.1.jpg";
import "../Pages/Audi.css";
const Audi = () => {
  return (
      <div className="Audi">
        <div>
          <Card src={Audi1} title={"Audi RS7 Sportback Specifications"} price={128000}
           text={"Power: 591 hp | Model: 2024 | Engine: 4.0L Twin-Turbo V8"} /> 
          
        </div>

        <div>
          <Card src={Audi2} title={"Audi A6 Sedan"} price={60000} 
           text={"Power: 335 hp | Model: 2024 | Engine: 3.0L Turbo V6"}/>
        </div>
        <div>
          <Card src={Audi3} title={"Audi R8 Coupe "} price={160000}
            text={"Power: 602 hp | Model: 2023 | Engine: 5.2L  V10"} />
        </div>
        <div>
          <Card src={Audi4} title={"Audi RS5 Coupe"} price={70000} 
            text={"Power: 450 hp | Model: 2015 | Engine: 4.2L V8"}/>
        </div>
      </div>
  );
};
export default Audi;