import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  TextField,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import { Add, Delete, Edit } from "@mui/icons-material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editDialog, setEditDialog] = useState({ open: false, todo: null, text: "" });
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      const todo = {
        id: Date.now(),
        text: newTodo,
        completed: false,
      };
      setTodos([...todos, todo]);
      setNewTodo("");
      showSnackbar("Đã thêm công việc thành công!");
    }
  };

  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    showSnackbar("Đã xóa công việc thành công!", "info");
  };

  const handleOpenEditDialog = (todo) => {
    setEditDialog({ open: true, todo, text: todo.text });
  };

  const handleCloseEditDialog = () => {
    setEditDialog({ open: false, todo: null, text: "" });
  };

  const handleSaveEdit = () => {
    if (editDialog.text.trim()) {
      setTodos(
        todos.map((todo) =>
          todo.id === editDialog.todo.id ? { ...todo, text: editDialog.text } : todo
        )
      );
      showSnackbar("Đã cập nhật công việc thành công!");
      handleCloseEditDialog();
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={6} pb={3}>
        <MDBox mb={3}>
          <Card>
            <MDBox p={3}>
              <MDTypography variant="h4" fontWeight="medium" mb={3}>
                Todo App
              </MDTypography>

              {/* Add Todo Input */}
              <MDBox display="flex" alignItems="center" mb={3}>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Thêm công việc mới..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddTodo()}
                  sx={{ mr: 1 }}
                />
                <IconButton
                  color="primary"
                  onClick={handleAddTodo}
                  sx={{
                    bgcolor: "info.main",
                    color: "white",
                    "&:hover": { bgcolor: "info.dark" },
                  }}
                >
                  <Add />
                </IconButton>
              </MDBox>

              {/* Todo List */}
              <List>
                {todos.map((todo) => (
                  <ListItem
                    key={todo.id}
                    sx={{
                      bgcolor: "grey.100",
                      mb: 1,
                      borderRadius: 1,
                      "&:hover": { bgcolor: "grey.200" },
                    }}
                    secondaryAction={
                      <MDBox>
                        <IconButton
                          edge="end"
                          onClick={() => handleOpenEditDialog(todo)}
                          sx={{ mr: 0.5 }}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          edge="end"
                          onClick={() => handleDeleteTodo(todo.id)}
                          color="error"
                          sx={{ mr: 0.5 }}
                        >
                          <Delete />
                        </IconButton>
                      </MDBox>
                    }
                  >
                    <Checkbox
                      checked={todo.completed}
                      onChange={() => handleToggleTodo(todo.id)}
                      sx={{ mr: 1 }}
                    />
                    <ListItemText
                      primary={todo.text}
                      sx={{
                        textDecoration: todo.completed ? "line-through" : "none",
                        color: todo.completed ? "text.secondary" : "text.primary",
                      }}
                    />
                  </ListItem>
                ))}
              </List>

              {todos.length === 0 && (
                <MDBox textAlign="center" py={3}>
                  <MDTypography variant="body2" color="text.secondary">
                    Chưa có công việc nào. Hãy thêm công việc mới!
                  </MDTypography>
                </MDBox>
              )}
            </MDBox>
          </Card>
        </MDBox>
      </MDBox>

      {/* Edit Dialog */}
      <Dialog open={editDialog.open} onClose={handleCloseEditDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Sửa công việc</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            variant="outlined"
            value={editDialog.text}
            onChange={(e) => setEditDialog({ ...editDialog, text: e.target.value })}
            onKeyPress={(e) => e.key === "Enter" && handleSaveEdit()}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialog}>Hủy</Button>
          <Button onClick={handleSaveEdit} variant="contained" color="primary">
            Lưu
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}

export default TodoApp;
