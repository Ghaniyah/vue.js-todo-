// This interface defines the "shape" of a single Todo item.
// Every Todo object in our app must have these properties with these types.
export interface Todo {
  id: number;
  task: string;
  completed: boolean;
  UserId: number; // The foreign key from the backend model
  createdAt: string; // Sequelize returns dates as ISO strings
  updatedAt: string;
}