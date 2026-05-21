import { createBrowserRouter } from "react-router";
import ApplicationTypesPage from "../Pages/ApplicationTypes/ApplicationTypesPage";
import PrivateLayout from "../Layout/PrivateLayout";

const router = createBrowserRouter([
  {
    path: "/application-types",
    element: (
      <PrivateLayout>
        <ApplicationTypesPage />
      </PrivateLayout>
    ),
  },
]);

export default router;
