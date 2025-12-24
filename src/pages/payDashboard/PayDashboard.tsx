import Cards from "../../components/card/Cards";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";
import Profile from "../../components/profile/Profile";
import Tabs from "../../components/tabs/Tabs";

const PayDashboard = () => {
  return (
    <div className="p-4 md:hidden">
      <Header />
      <Profile />
      <Tabs />
      <div className="flex flex-col gap-2.5">
        <Cards percent={60} />
        <Cards outStandingDept percent={60} />
        <Cards percent={100} />
      </div>
      <Footer />
    </div>
  );
};

export default PayDashboard;
