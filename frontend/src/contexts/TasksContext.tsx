import { createContext, useContext, useReducer, ReactNode } from 'react';
import { Task, TaskStatus, SortField, SortOrder, Pagination } from '../types';

interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  pagination: Pagination | null;
  statusFilter: TaskStatus | '';
  sortField: SortField;
  sortOrder: SortOrder;
}

type TasksAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_TASKS'; payload: { tasks: Task[]; pagination: Pagination } }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_STATUS_FILTER'; payload: TaskStatus | '' }
  | { type: 'SET_SORT'; payload: { field: SortField; order: SortOrder } };

interface TasksContextType extends TasksState {
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setTasks: (tasks: Task[], pagination: Pagination) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (uuid: string) => void;
  setStatusFilter: (status: TaskStatus | '') => void;
  setSorting: (field: SortField, order: SortOrder) => void;
  getSortedTasks: () => Task[];
}

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
  pagination: null,
  statusFilter: '',
  sortField: 'created_at',
  sortOrder: 'desc',
};

function tasksReducer(state: TasksState, action: TasksAction): TasksState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload.tasks,
        pagination: action.payload.pagination,
        loading: false,
        error: null,
      };
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.uuid === action.payload.uuid ? action.payload : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.uuid !== action.payload),
      };
    case 'SET_STATUS_FILTER':
      return { ...state, statusFilter: action.payload };
    case 'SET_SORT':
      return {
        ...state,
        sortField: action.payload.field,
        sortOrder: action.payload.order,
      };
    default:
      return state;
  }
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export function useTasks() {
  const context = useContext(TasksContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
}

interface TasksProviderProps {
  children: ReactNode;
}

export function TasksProvider({ children }: TasksProviderProps) {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const setTasks = (tasks: Task[], pagination: Pagination) => {
    dispatch({ type: 'SET_TASKS', payload: { tasks, pagination } });
  };

  const addTask = (task: Task) => {
    dispatch({ type: 'ADD_TASK', payload: task });
  };

  const updateTask = (task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  };

  const deleteTask = (uuid: string) => {
    dispatch({ type: 'DELETE_TASK', payload: uuid });
  };

  const setStatusFilter = (status: TaskStatus | '') => {
    dispatch({ type: 'SET_STATUS_FILTER', payload: status });
  };

  const setSorting = (field: SortField, order: SortOrder) => {
    dispatch({ type: 'SET_SORT', payload: { field, order } });
  };

  const getSortedTasks = (): Task[] => {
    const sortedTasks = [...state.tasks].sort((a, b) => {
      let aValue: string | undefined;
      let bValue: string | undefined;

      if (state.sortField === 'created_at') {
        aValue = a.created_at;
        bValue = b.created_at;
      } else if (state.sortField === 'due_date') {
        aValue = a.due_date || '';
        bValue = b.due_date || '';
      }

      if (!aValue && !bValue) return 0;
      if (!aValue) return 1;
      if (!bValue) return -1;

      const comparison = aValue.localeCompare(bValue);
      return state.sortOrder === 'asc' ? comparison : -comparison;
    });

    return sortedTasks;
  };

  const contextValue: TasksContextType = {
    ...state,
    setLoading,
    setError,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    setStatusFilter,
    setSorting,
    getSortedTasks,
  };

  return <TasksContext.Provider value={contextValue}>{children}</TasksContext.Provider>;
}
