/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDBadge from "components/MDBadge";
import IconButton from "@mui/material/IconButton";
import { Edit, Delete } from "@mui/icons-material";

export default function data(users, onEdit, onDelete) {
  return {
    columns: [
      { Header: "ID", accessor: "id", width: "10%", align: "center" },
      { Header: "Họ Tên", accessor: "hoTen", width: "30%", align: "left" },
      { Header: "Email", accessor: "email", width: "30%", align: "left" },
      { Header: "Vai Trò", accessor: "vaiTro", width: "10%", align: "center" },
      { Header: "Thao Tác", accessor: "action", align: "center" },
    ],

    rows: users.map((user) => ({
      id: (
        <MDTypography variant="caption" color="text" fontWeight="medium">
          {user.id}
        </MDTypography>
      ),
      hoTen: (
        <MDTypography variant="button" fontWeight="medium">
          {user.hoTen}
        </MDTypography>
      ),
      email: (
        <MDTypography variant="caption" color="text" fontWeight="medium">
          {user.email}
        </MDTypography>
      ),
      vaiTro: (
        <MDBox ml={-1}>
          <MDBadge
            badgeContent={user.vaiTro}
            color={user.vaiTro === "Admin" ? "success" : "info"}
            variant="gradient"
            size="sm"
          />
        </MDBox>
      ),
      action: (
        <MDBox display="flex" justifyContent="center" alignItems="center">
          <IconButton color="info" onClick={() => onEdit(user)} size="small" sx={{ mr: 0.5 }}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton color="error" onClick={() => onDelete(user.id)} size="small">
            <Delete fontSize="small" />
          </IconButton>
        </MDBox>
      ),
    })),
  };
}
