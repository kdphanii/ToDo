// let { todoModel } = require("./../models/TodoModel");

// exports.getTodos = async (req, res) => {
// 	try {
// 		let todos = await todoModel.find({});

// 		res.status(200).json({
// 			status: "sucess",
// 			data: todos,
// 		});
// 	} catch (err) {
// 		res.status(500).json({
// 			status: "fail",
// 			message: err.message,
// 		});
// 	}
// };

// exports.postTodo = async (req, res) => {
// 	try {
// 		let todo = await todoModel.create(req.body);

// 		res.status(200).json({
// 			status: "success",
// 			data: todo,
// 		});
// 	} catch (err) {
// 		res.status(500).json({
// 			status: "fail",
// 			message: err.message,
// 		});
// 	}
// };
// exports.updateTodo = async (req, res) => {
// 	try {
// 		let todo = await todoModel.findByIdAndUpdate(req.params.id, req.body, {
// 			new: true,
// 			runValidators: true,
// 		});

// 		res.status(200).json({
// 			status: "sucess",
// 			data: todo,
// 		});
// 	} catch (err) {
// 		res.status(500).json({
// 			status: "fail",
// 			message: err.message,
// 		});
// 	}
// };
// exports.deleteTodo = async (req, res) => {
// 	try {
// 		let todo = await todoModel.findByIdAndDelete(req.params.id);

// 		res.status(200).json({
// 			status: "sucess",
// 			data: todo,
// 		});
// 	} catch (err) {
// 		res.status(500).json({
// 			status: "fail",
// 			message: err.message,
// 		});
// 	}
// };

let { todoModel } = require("./../models/TodoModel");

// Get all todos
exports.getTodos = async (req, res) => {
  try {
    let todos = await todoModel.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      count: todos.length,
      data: todos,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

// Create a new todo
exports.postTodo = async (req, res) => {
  try {
    let { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        status: "fail",
        message: "Both name and description are required",
      });
    }

    let todo = await todoModel.create(req.body);

    res.status(201).json({
      status: "success",
      message: "Task created successfully",
      data: todo,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

// Update a todo (toggle or edit)
exports.updateTodo = async (req, res) => {
  try {
    let todo = await todoModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({
        status: "fail",
        message: "Task not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Task updated successfully",
      data: todo,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

// Delete a todo
exports.deleteTodo = async (req, res) => {
  try {
    let todo = await todoModel.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({
        status: "fail",
        message: "Task not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Task deleted successfully",
      data: todo,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};
