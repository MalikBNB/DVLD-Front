import { ConfigProvider } from "antd";
import defaultAppConfig from "./Config/app.theme";
import { RouterProvider } from "react-router";
import router from "./Routes";

function App() {
  return (
    <ConfigProvider {...defaultAppConfig}>
      <RouterProvider router={router} />
    </ConfigProvider>
  );
}

export default App;
