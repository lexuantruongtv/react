/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDBadge from "components/MDBadge";

export default function data() {
  const User = ({ name, email }) => (
    <MDBox lineHeight={1} textAlign="left">
      <MDTypography display="block" variant="button" fontWeight="medium">
        {name}
      </MDTypography>
      <MDTypography variant="caption">{email}</MDTypography>
    </MDBox>
  );

  return {
    columns: [
      { Header: "ID", accessor: "id", width: "10%", align: "center" },
      { Header: "Họ Tên", accessor: "hoTen", width: "35%", align: "left" },
      { Header: "Email", accessor: "email", width: "35%", align: "left" },
      { Header: "Vai Trò", accessor: "vaiTro", align: "center" },
    ],

    rows: [
      {
        id: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            1
          </MDTypography>
        ),
        hoTen: <User name="Nguyễn Văn An" />,
        email: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            nguyenvanan@example.com
          </MDTypography>
        ),
        vaiTro: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="Admin" color="success" variant="gradient" size="sm" />
          </MDBox>
        ),
      },
      {
        id: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            2
          </MDTypography>
        ),
        hoTen: <User name="Trần Thị Bình" />,
        email: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            tranthibinh@example.com
          </MDTypography>
        ),
        vaiTro: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="User" color="info" variant="gradient" size="sm" />
          </MDBox>
        ),
      },
      {
        id: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            3
          </MDTypography>
        ),
        hoTen: <User name="Lê Văn Cường" />,
        email: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            levancuong@example.com
          </MDTypography>
        ),
        vaiTro: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="User" color="info" variant="gradient" size="sm" />
          </MDBox>
        ),
      },
      {
        id: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            4
          </MDTypography>
        ),
        hoTen: <User name="Phạm Thị Dung" />,
        email: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            phamthidung@example.com
          </MDTypography>
        ),
        vaiTro: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="Admin" color="success" variant="gradient" size="sm" />
          </MDBox>
        ),
      },
      {
        id: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            5
          </MDTypography>
        ),
        hoTen: <User name="Hoàng Văn Em" />,
        email: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            hoangvanem@example.com
          </MDTypography>
        ),
        vaiTro: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="User" color="info" variant="gradient" size="sm" />
          </MDBox>
        ),
      },
      {
        id: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            6
          </MDTypography>
        ),
        hoTen: <User name="Đỗ Thị Phương" />,
        email: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            dothiphuong@example.com
          </MDTypography>
        ),
        vaiTro: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="User" color="info" variant="gradient" size="sm" />
          </MDBox>
        ),
      },
    ],
  };
}
