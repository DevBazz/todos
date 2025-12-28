import { db } from "@/utils/db";
import * as actions from "./actions/index"
import React from "react";

const Home = async () => {
  const data = await db.todo.findMany({
    select: {
      input: true,
      id: true,
    },
  });

  

  return (
    <div className="h-screen w-screen bg-gray-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 ">
        <form action={actions.createTodo} className="flex flex-col gap-4">
          <input
            type="text"
            name="input"
            placeholder="Add a new todo..."
            className="px-4 py-2 border-2 border-purple-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
          <button
            type="submit"
            className="bg-purple-800 text-white py-2 rounded-lg hover:bg-purple-900 transition duration-300"
          >
            Add Todo
          </button>
        </form>

        <div className="mt-8 space-y-4">
          {data.map((todo) => (
            <form
              action={actions.editTodo}
              key={todo.id}
              className="flex items-center justify-center space-x-4"
            >
              <input type="hidden" name="inputId" value={todo.id} />
              <input
                className="w-ful px-4 py-2 border-2 border-purple-800 
            rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                type="text"
                name="input"
                defaultValue={todo.input}
              />

              <div className="space-x-2">
                <button 
                className="bg-green-600 text-white py-1.5 px-4 rounded-lg hover:bg-green-700 transition duration-30"
                type="submit">
                  Save</button>
                <button formAction={actions.deleteTodo} className="bg-red-500 text-white py-1.5 px-4 rounded-lg hover:bg-red-600 transition duration-300">
                  Delete
                </button>
              </div>
            </form>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
