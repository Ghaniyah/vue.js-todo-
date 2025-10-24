<template>
  <div class="todo-list-container">
    <h1>My To-Do List</h1>
    <form @submit.prevent="addTodo">
      <input type="text" v-model="newTask" placeholder="Add a new task..." />
      <button type="submit">Add</button>
    </form>
    <ul>
      <li v-for="todo in todos" :key="todo.id" :class="{ completed: todo.completed }">
        <span @click="toggleTodo(todo)">{{ todo.task }}</span>
        <button @click="deleteTodo(todo.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import apiClient from '../api';
import type { Todo } from '../types';

const todos = ref<Todo[]>([]);
const newTask = ref<string>('');

const fetchTodos = async (): Promise<void> => {
  try {
    const response = await apiClient.get('/todos');
    todos.value = response.data;
  } catch (error) {
    console.error('Failed to fetch todos:', error);
  }
};

const addTodo = async (): Promise<void> => {
  if (!newTask.value.trim()) return;
  try {
    const response = await apiClient.post('/todos', { task: newTask.value });
    todos.value.push(response.data);
    newTask.value = '';
  } catch (error) {
    console.error('Failed to add todo:', error);
  }
};

const toggleTodo = async (todo: Todo): Promise<void> => {
  try {
    const updatedTodo = { ...todo, completed: !todo.completed };
    const response = await apiClient.put(`/todos/${todo.id}`, updatedTodo);
    const index = todos.value.findIndex(t => t.id === todo.id);
    if (index !== -1) {
      todos.value[index] = response.data;
    }
  } catch (error) {
    console.error('Failed to update todo:', error);
  }
};

const deleteTodo = async (id: number): Promise<void> => {
  try {
    await apiClient.delete(`/todos/${id}`);
    todos.value = todos.value.filter(t => t.id !== id);
  } catch (error) {
    console.error('Failed to delete todo:', error);
  }
};

onMounted(fetchTodos);
</script>

<style scoped>
.completed span { text-decoration: line-through; color: #888; }
li { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
li span { cursor: pointer; }
</style>