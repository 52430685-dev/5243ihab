import Card from "../Components/Card";
import BMW1 from "../assets/BMW3.jpg";
import BMW2 from "../assets/hq720.BMW.jpg";
import BMW3 from "../assets/sddefault.BMW.jpg";
import BMW4 from "../assets/BMW.45.jpg";
import "../Pages/BMW.css";

const BMW = () => {
  return (
    <div className="BMW">
      <div>
        <Card src={BMW1} title={"BMW M4 Coupe"} price={65000}
         text={"Power: 425 hp | Model: 2016 | Engine: 3.0L Twin-Turbo 16 "}
        />
      </div>
      <div>
        <Card src={BMW2} title={"BMW M2 Coupe"} price={68000}
         text={"Power: 453 hp | Model: 2024 | Engine: 3.0L Twin-Turbo 16 "}
        />
      </div>
      <div>
        <Card src={BMW3} title={"BMW M5 Sedan"} price={120000}
         text={"Power: 717 hp | Model: 2025 | Engine: 4.4L Twin-Turbo V8 Hybrid "}
        />
      </div>
      <div>
        <Card src={BMW4} title={"BMW M4 Coupe"} price={79000} 
         text={"Power: 503 hp | Model: 2025 | Engine: 3.0L Twin-Turbo 16 "}
        />
      </div>
    </div>
  );
};
export default BMW;