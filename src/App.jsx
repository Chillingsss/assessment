import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
	const [input, setInput] = useState("");
	const [todos, setTodos] = useState([]);
	const [done, setDone] = useState([]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (input.trim() === "") return;
		addTodo();
	};

	const addTodo = () => {
		setTodos((prev) => [...prev, input.trim()]);
		setInput("");
	};

	const removeTodo = (index) => {
		setTodos((prev) => prev.filter((_, i) => i !== index));
	};

	const markAsDone = (index) => () => {
		const finished = todos[index];
		setDone((prev) => [...prev, finished]);
		removeTodo(index);
	};

	const removeDone = (index) => {
		setDone((prev) => prev.filter((_, i) => i !== index));
	};

	return (
		<>
			<div className="container">
				<h1>Todo List</h1>

				<form className="input-section" onSubmit={handleSubmit}>
					<input
						type="text"
						value={input}
						placeholder="Enter a task.."
						onChange={(e) => setInput(e.target.value)}
					/>
					<button type="submit">Add</button>
				</form>

				<h2>Todo List</h2>
				<ul className="todo-list">
					{todos.length === 0 && <li>No tasks available</li>}
					{todos.map((task, index) => (
						<li key={index} className="todo-item">
							<span>{task}</span>
							<div>
								<button className="done-btn" onClick={markAsDone(index)}>
									Done
								</button>
								<button
									className="delete-btn"
									onClick={() => removeTodo(index)}
								>
									X
								</button>
							</div>
						</li>
					))}
				</ul>

				<h2>Completed Tasks</h2>
				<ul className="done-list">
					{done.length === 0 && <p>No completed tasks...</p>}
					{done.map((task, index) => (
						<li key={index} className="done-item">
							<span>{task}</span>
							<button className="delete-btn" onClick={() => removeDone(index)}>
								X
							</button>
						</li>
					))}
				</ul>
			</div>
		</>
	);
}

export default App;
