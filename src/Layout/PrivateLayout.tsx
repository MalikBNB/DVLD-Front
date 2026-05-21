import { Layout } from "antd";
import Header from "../Components/Header/Header";
import SideBar from "../Components/SideBar/SideBar";
import Footer from "../Components/Footer/Footer";

const { Content } = Layout;

export default function PrivateLayout({ children }) {
  return (
    <Layout className="min-h-screen flex flex-column">
      <SideBar />
      <Layout className="px-6 pt-6 flex">
        <Header />
        <Content className="grow">{children}</Content>
        <Footer />
      </Layout>
    </Layout>
  );
}
