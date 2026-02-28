// Our blank dashboard shell — uses the same layout pattern as every template page
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

function Dashboard(): JSX.Element {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={3} minHeight="60vh">
        <MDTypography variant="h4" fontWeight="medium">
          Dashboard
        </MDTypography>
        <MDTypography variant="body2" color="text" mt={1}>
          Welcome — start building here.
        </MDTypography>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;
