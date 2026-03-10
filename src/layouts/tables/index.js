import { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import TablePagination from "@mui/material/TablePagination";
import { Add, Search } from "@mui/icons-material";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DataTable from "examples/Tables/DataTable";

import authorsTableData from "layouts/tables/data/authorsTableData";
import projectsTableData from "layouts/tables/data/projectsTableData";
import usersTableData from "layouts/tables/data/usersTableData";

function Tables() {
  const { columns, rows } = authorsTableData();
  const { columns: pColumns, rows: pRows } = projectsTableData();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({ hoTen: "", email: "", vaiTro: "User" });
  const [editDialog, setEditDialog] = useState({ open: false, user: null });
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Sorting
  const [orderBy, setOrderBy] = useState("id");
  const [order, setOrder] = useState("asc");

  // Load data from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch("/users.json");
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        showSnackbar("Lỗi khi tải dữ liệu!", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleAddUser = () => {
    if (formData.hoTen.trim() && formData.email.trim()) {
      const newUser = {
        id: Math.max(...users.map((u) => u.id), 0) + 1,
        hoTen: formData.hoTen,
        email: formData.email,
        vaiTro: formData.vaiTro,
      };
      setUsers([...users, newUser]);
      setFormData({ hoTen: "", email: "", vaiTro: "User" });
      showSnackbar("Đã thêm người dùng thành công!");
    }
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    showSnackbar("Đã xóa người dùng thành công!", "info");
  };

  const handleOpenEditDialog = (user) => {
    setEditDialog({ open: true, user: { ...user } });
  };

  const handleSaveEdit = () => {
    if (editDialog.user.hoTen.trim() && editDialog.user.email.trim()) {
      setUsers(users.map((user) => (user.id === editDialog.user.id ? editDialog.user : user)));
      showSnackbar("Đã cập nhật người dùng thành công!");
      setEditDialog({ open: false, user: null });
    }
  };

  // Filter
  const filteredUsers = users.filter((user) =>
    user.hoTen.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sorting
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (orderBy === "hoTen" || orderBy === "email" || orderBy === "vaiTro") {
      const aValue = a[orderBy].toLowerCase();
      const bValue = b[orderBy].toLowerCase();
      if (order === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      }
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
    if (order === "asc") {
      return a[orderBy] - b[orderBy];
    }
    return b[orderBy] - a[orderBy];
  });

  // Pagination
  const paginatedUsers = sortedUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Get columns and rows from usersTableData
  const { columns: uColumns, rows: uRows } = usersTableData(
    paginatedUsers,
    handleOpenEditDialog,
    handleDeleteUser
  );

  // Add sorting to columns
  const sortableColumns = uColumns.map((col) => {
    if (
      col.accessor === "id" ||
      col.accessor === "hoTen" ||
      col.accessor === "email" ||
      col.accessor === "vaiTro"
    ) {
      return {
        ...col,
        Header: (
          <MDBox
            onClick={() => handleRequestSort(col.accessor)}
            sx={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              fontWeight: orderBy === col.accessor ? "bold" : "medium",
              color: orderBy === col.accessor ? "info.main" : "text.primary",
              "&:hover": {
                color: "info.main",
              },
            }}
          >
            {col.Header}
            {orderBy === col.accessor && (
              <MDBox component="span" sx={{ ml: 0.5, fontSize: "1.2rem" }}>
                {order === "asc" ? "↑" : "↓"}
              </MDBox>
            )}
          </MDBox>
        ),
      };
    }
    return col;
  });

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={6} pb={3}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card>
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
              >
                <MDTypography variant="h6" color="white">
                  Users Table
                </MDTypography>
              </MDBox>

              <MDBox p={3}>
                <Card sx={{ mb: 3, p: 2, boxShadow: 2 }}>
                  <MDTypography variant="h6" mb={2}>
                    Thêm Người Dùng Mới
                  </MDTypography>
                  <Grid container spacing={2} mb={3}>
                    <Grid item xs={12} md={3}>
                      <MDInput
                        fullWidth
                        label="Họ Tên"
                        value={formData.hoTen}
                        onChange={(e) => setFormData({ ...formData, hoTen: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <MDInput
                        fullWidth
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} md={2}>
                      <TextField
                        fullWidth
                        select
                        label="Vai Trò"
                        value={formData.vaiTro}
                        onChange={(e) => setFormData({ ...formData, vaiTro: e.target.value })}
                        variant="outlined"
                        InputLabelProps={{ shrink: true }}
                        sx={{ "& .MuiOutlinedInput-root": { height: "45px" } }}
                      >
                        <MenuItem value="User">User</MenuItem>
                        <MenuItem value="Admin">Admin</MenuItem>
                      </TextField>
                    </Grid>
                    <Grid item xs={12} md={2}>
                      <MDButton
                        fullWidth
                        variant="gradient"
                        color="info"
                        startIcon={<Add />}
                        onClick={handleAddUser}
                      >
                        Thêm
                      </MDButton>
                    </Grid>
                  </Grid>

                  <MDBox display="flex" alignItems="center">
                    <Search sx={{ mr: 1, color: "text.secondary" }} />
                    <MDInput
                      label="Tìm kiếm theo tên..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      sx={{ maxWidth: 400 }}
                    />
                  </MDBox>
                </Card>

                <Card sx={{ boxShadow: 2 }}>
                  <MDBox p={2}>
                    {loading ? (
                      <MDBox display="flex" justifyContent="center" alignItems="center" p={5}>
                        <CircularProgress />
                      </MDBox>
                    ) : (
                      <>
                        <DataTable
                          table={{ columns: sortableColumns, rows: uRows }}
                          isSorted={false}
                          entriesPerPage={false}
                          showTotalEntries={false}
                          noEndBorder
                        />
                        <TablePagination
                          component="div"
                          count={filteredUsers.length}
                          page={page}
                          onPageChange={handleChangePage}
                          rowsPerPage={rowsPerPage}
                          onRowsPerPageChange={handleChangeRowsPerPage}
                          rowsPerPageOptions={[5, 10, 25]}
                          labelRowsPerPage="Số hàng mỗi trang:"
                        />
                      </>
                    )}
                  </MDBox>
                </Card>
              </MDBox>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
              >
                <MDTypography variant="h6" color="white">
                  Authors Table
                </MDTypography>
              </MDBox>
              <MDBox pt={3}>
                <DataTable
                  table={{ columns, rows }}
                  isSorted={false}
                  entriesPerPage={false}
                  showTotalEntries={false}
                  noEndBorder
                />
              </MDBox>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
              >
                <MDTypography variant="h6" color="white">
                  Projects Table
                </MDTypography>
              </MDBox>
              <MDBox pt={3}>
                <DataTable
                  table={{ columns: pColumns, rows: pRows }}
                  isSorted={false}
                  entriesPerPage={false}
                  showTotalEntries={false}
                  noEndBorder
                />
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      <Dialog
        open={editDialog.open}
        onClose={() => setEditDialog({ open: false, user: null })}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Chỉnh Sửa Người Dùng</DialogTitle>
        <DialogContent>
          <MDBox pt={2}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <MDInput
                  fullWidth
                  label="Họ Tên"
                  value={editDialog.user?.hoTen || ""}
                  onChange={(e) =>
                    setEditDialog({
                      ...editDialog,
                      user: { ...editDialog.user, hoTen: e.target.value },
                    })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <MDInput
                  fullWidth
                  label="Email"
                  type="email"
                  value={editDialog.user?.email || ""}
                  onChange={(e) =>
                    setEditDialog({
                      ...editDialog,
                      user: { ...editDialog.user, email: e.target.value },
                    })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Vai Trò"
                  value={editDialog.user?.vaiTro || "User"}
                  onChange={(e) =>
                    setEditDialog({
                      ...editDialog,
                      user: { ...editDialog.user, vaiTro: e.target.value },
                    })
                  }
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  sx={{ "& .MuiOutlinedInput-root": { height: "45px" } }}
                >
                  <MenuItem value="User">User</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </MDBox>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog({ open: false, user: null })}>Hủy</Button>
          <MDButton onClick={handleSaveEdit} variant="gradient" color="info">
            Lưu
          </MDButton>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Footer />
    </DashboardLayout>
  );
}

export default Tables;
