/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDBadge from "components/MDBadge";
import IconButton from "@mui/material/IconButton";
import { Edit, Delete } from "@mui/icons-material";

// Dữ liệu người dùng ban đầu
export const initialUsersData = [
  { id: 1, hoTen: "Nguyễn Văn An", email: "nguyenvanan@example.com", vaiTro: "Admin" },
  { id: 2, hoTen: "Trần Thị Bình", email: "tranthibinh@example.com", vaiTro: "User" },
  { id: 3, hoTen: "Lê Văn Cường", email: "levancuong@example.com", vaiTro: "User" },
  { id: 4, hoTen: "Phạm Thị Dung", email: "phamthidung@example.com", vaiTro: "Admin" },
  { id: 5, hoTen: "Hoàng Văn Em", email: "hoangvanem@example.com", vaiTro: "User" },
  { id: 6, hoTen: "Đỗ Thị Phương", email: "dothiphuong@example.com", vaiTro: "User" },
];

export default function data(users, onEdit, onDelete) {
  return {
    columns: [
      { Header: "ID", accessor: "id", width: "10%", align: "center" },
      { Header: "Họ Tên", accessor: "hoTen", width: "30%", align: "left" },
      { Header: "Email", accessor: "email", width: "30%", align: "left" },
      { Header: "Vai Trò", accessor: "vaiTro", align: "center" },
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
