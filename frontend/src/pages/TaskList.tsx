import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Fab,
  useTheme,
  useMediaQuery,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TasksContext';
import { apiService } from '../services/api';
import { TaskStatus, SortField, SortOrder } from '../types';
import TaskCard from '../components/TaskCard';
import TaskDialog from '../components/TaskDialog';

export default function TaskList() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const { user, logout } = useAuth();
  const {
    tasks,
    loading,
    error,
    pagination,
    statusFilter,
    sortField,
    sortOrder,
    setLoading,
    setError,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    setStatusFilter,
    setSorting,
    getSortedTasks,
  } = useTasks();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [currentPage, setCurrentPage] = useState(1);

  const loadTasks = async (page = 1) => {
    setLoading(true);
    try {
      const response = await apiService.getTasks({
        status: statusFilter || undefined,
        page,
        limit: 10,
      });
      setTasks(response.data.tasks, response.data.pagination);
      setCurrentPage(page);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error loading tasks');
    }
  };

  useEffect(() => {
    loadTasks();
  }, [statusFilter]);

  const handleCreateTask = async (taskData: any) => {
    try {
      const response = await apiService.createTask(taskData);
      addTask(response.data.task);
      setDialogOpen(false);
      setSnackbar({ open: true, message: 'Task created successfully', severity: 'success' });
    } catch (err: any) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Error creating task', severity: 'error' });
    }
  };

  const handleUpdateTask = async (taskData: any) => {
    if (!editingTask) return;
    
    try {
      const response = await apiService.updateTask(editingTask.uuid, taskData);
      updateTask(response.data.task);
      setDialogOpen(false);
      setEditingTask(null);
      setSnackbar({ open: true, message: 'Task updated successfully', severity: 'success' });
    } catch (err: any) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Error updating task', severity: 'error' });
    }
  };

  const handleDeleteTask = async (uuid: string) => {
    try {
      await apiService.deleteTask(uuid);
      deleteTask(uuid);
      setSnackbar({ open: true, message: 'Task deleted successfully', severity: 'success' });
    } catch (err: any) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Error deleting task', severity: 'error' });
    }
  };

  const handleEditTask = (task: any) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleSort = (field: SortField) => {
    const newOrder: SortOrder = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSorting(field, newOrder);
  };

  const handleLoadMore = () => {
    if (pagination && currentPage < pagination.totalPages) {
      loadTasks(currentPage + 1);
    }
  };

  const sortedTasks = getSortedTasks();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My Todo List
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            Hello, {user?.email}
          </Typography>
          <IconButton color="inherit" onClick={logout}>
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <InputLabel>Filter by status</InputLabel>
              <Select
                value={statusFilter}
                label="Filter by status"
                onChange={(e) => setStatusFilter(e.target.value as TaskStatus | '')}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2">Sort by:</Typography>
              <ToggleButtonGroup size="small" exclusive>
                <ToggleButton
                  value="created_at"
                  selected={sortField === 'created_at'}
                  onClick={() => handleSort('created_at')}
                >
                  Created {sortField === 'created_at' && (sortOrder === 'asc' ? '↑' : '↓')}
                </ToggleButton>
                <ToggleButton
                  value="due_date"
                  selected={sortField === 'due_date'}
                  onClick={() => handleSort('due_date')}
                >
                  Due Date {sortField === 'due_date' && (sortOrder === 'asc' ? '↑' : '↓')}
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Grid>

          {!isMobile && (
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setDialogOpen(true)}
                >
                  Add Task
                </Button>
              </Box>
            </Grid>
          )}
        </Grid>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading && tasks.length === 0 ? (
          <Typography>Loading...</Typography>
        ) : (
          <Grid container spacing={2}>
            {sortedTasks.map((task) => (
              <Grid item xs={12} sm={6} md={4} key={task.uuid}>
                <TaskCard
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {sortedTasks.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="h6" color="text.secondary">
              No tasks to show
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Start by adding your first task
            </Typography>
          </Box>
        )}

        {pagination && currentPage < pagination.totalPages && (
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button
              variant="outlined"
              onClick={handleLoadMore}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Load more'}
            </Button>
          </Box>
        )}
      </Container>

      {isMobile && (
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
          }}
          onClick={() => setDialogOpen(true)}
        >
          <AddIcon />
        </Fab>
      )}

      <TaskDialog
        open={dialogOpen}
        task={editingTask}
        onClose={() => {
          setDialogOpen(false);
          setEditingTask(null);
        }}
        onSave={editingTask ? handleUpdateTask : handleCreateTask}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
