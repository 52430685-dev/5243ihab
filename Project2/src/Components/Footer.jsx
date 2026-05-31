import Instagram from "../assets/insta.avif";
import Facebook from "../assets/LogoFacbook.webp";
import Phone from "../assets/LogoPhone.jpg";
import Location from "../assets/LogoLocation.png";
import "../Components/Footer.css";
const Footer = () => {
  return (
    <footer>
      <div className="footer">
        <div>
          <img src={Phone} alt="error" />
          <p>Phone Number:</p>
          <p>+961/76 445 846</p>
          
        </div>
        <div>
          <p>Location:</p>
          <img src={Location} alt="error" />
        </div>
        <div>
          <p>Facebook:</p>
          <img src={Facebook} alt="" />
        </div>
        <div>
          <p>Instagram:</p>
          <img src={Instagram} alt="" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;