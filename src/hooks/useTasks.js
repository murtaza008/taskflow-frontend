import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksAPI } from '@/services/api';
import { toast } from 'sonner';

export const useTasks = () => {
  const queryClient = useQueryClient();

  // Fetch tasks
  const { data, isLoading, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const response = await tasksAPI.getTasks();
      if (response.success) {
        return response.tasks;
      }
      throw new Error(response.message || 'Failed to fetch tasks');
    },
  });

  // Create task mutation
  const createMutation = useMutation({
    mutationFn: async (taskData) => {
      const response = await tasksAPI.createTask(taskData);
      if (response.success) {
        return response.task;
      }
      throw new Error(response.message || 'Failed to create task');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task created successfully');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to create task');
    },
  });

  // Update task mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, taskData }) => {
      const response = await tasksAPI.updateTask(id, taskData);
      if (response.success) {
        return response.task;
      }
      throw new Error(response.message || 'Failed to update task');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task updated successfully');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to update task');
    },
  });

  // Delete task mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const response = await tasksAPI.deleteTask(id);
      if (response.success) {
        return id;
      }
      throw new Error(response.message || 'Failed to delete task');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task deleted successfully');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to delete task');
    },
  });

  const addTask = (taskData) => {
    createMutation.mutate(taskData);
  };

  const updateTask = (id, updates) => {
    updateMutation.mutate({ id, taskData: updates });
  };

  const deleteTask = (id) => {
    deleteMutation.mutate(id);
  };

  const toggleComplete = (id, currentStatus) => {
    updateTask(id, { completed: !currentStatus });
  };

  return {
    tasks: data || [],
    isLoading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  };
};

