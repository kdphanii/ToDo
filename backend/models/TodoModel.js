// let mongoose = require("mongoose");

// let todoSchema = new mongoose.Schema({
// 	name: {
// 		type: String,
// 		required: [true, "name is mandate"],
// 	},
// 	description: {
// 		type: String,
// 		required: [true, "descriptions is mandate"],
// 	},
// 	done: {
// 		type: Boolean,
// 		required: [true, "done is req"],
// 		default: false,
// 	},
// });

// let todoModel = mongoose.model("task", todoSchema);

// module.exports = { todoModel };

let mongoose = require("mongoose");

let todoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Task name is mandatory"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Task description is mandatory"],
      trim: true,
    },
    done: {
      type: Boolean,
      default: false, // default not completed
    },
  },
  { timestamps: true } // createdAt, updatedAt automatically
);

let todoModel = mongoose.model("Task", todoSchema);

module.exports = { todoModel };
