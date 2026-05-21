import { Layout } from "antd";

const { Footer: AntFooter } = Layout;

export default function Footer() {
  return (
    <AntFooter className="text-center">
      <p className="ant-layout-footer text-gray-900 font-thin">
        ©2026 Transportation Ministry - Driving License Management System. All
        rights reserved{" "}
      </p>
    </AntFooter>
  );
}
