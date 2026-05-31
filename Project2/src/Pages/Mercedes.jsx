import Card from "../Components/Card";
import Mercedes1 from "../assets/Mercedes3.jpg";
import Mercedes2 from "../assets/Mercedes2.webp";
import Mercedes3 from "../assets/Mercedess.23.avif";
import Mercedes4 from "../assets/Mercedess.34.jpg";
import "../Pages/Mercedes.css";

const Mercedes = () => {
  return (
    <div className="Mercedes">
      <div>
        <Card src={Mercedes1} title={"Mercedes-AMG E53 Hybrid"} price={88000} 
          text={"Power: 604 hp | Model: 2025 | Engine: 3.0L Turbo 16 Hybrid"}/>
      </div>
      <div>
        <Card src={Mercedes2} title={"Mercedes-AMG G63"} price={185000}
        text={"Power: 577 hp | Model: 2025 | Engine: 4.0L Twin-Turbo V8"}
         />
      </div>
      <div>
        <Card src={Mercedes3} title={"Mercedes-AMG C63 S E Performance"} price={86000}
         text={"Power: 671 hp | Model: 2024 | Engine: 2.0L Turbo 14 Hybrid "}
         />
      </div>
      <div>
        <Card src={Mercedes4} title={"Mercedes-AMG GT 63 S 4-Door Coupe"} price={170000}
         text={"Power: 630 hp | Model: 2024 | Engine: 4.0L Twin-Turbo V8 "}
        />
      </div>
    </div>
  );
};
export default Mercedes;