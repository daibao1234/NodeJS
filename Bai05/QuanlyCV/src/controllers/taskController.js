const mongoose = require('mongoose');
const Task = require('../models/Task');

const ALLOWED_STATUSES = ['pending', 'in-progress', 'completed'];
const ALLOWED_PRIORITIES = ['low', 'medium', 'high'];

// GET /api/tasks (hỗ trợ lọc ?status=completed và ?priority=high)
const getTasks = async (req, res) => {
  try {
    const { status, priority } = req.query;
    const filter = {};

    if (status !== undefined) {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Tham số status không hợp lệ. Chỉ nhận: ${ALLOWED_STATUSES.join(', ')}`,
        });
      }
      filter.status = status;
    }

    if (priority !== undefined) {
      if (!ALLOWED_PRIORITIES.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: `Tham số priority không hợp lệ. Chỉ nhận: ${ALLOWED_PRIORITIES.join(', ')}`,
        });
      }
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi lấy danh sách công việc',
      error: error.message,
    });
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xem chi tiết công việc',
      error: error.message,
    });
  }
};

// POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề công việc (title) là bắt buộc',
      });
    }

    if (!dueDate || Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        success: false,
        message: 'Thời hạn (dueDate) không hợp lệ',
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description !== undefined ? String(description).trim() : '',
      dueDate: new Date(dueDate),
      priority: priority || 'medium',
      status: status || 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công',
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu đầu vào không hợp lệ',
        errors: Object.values(error.errors).map((e) => e.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi thêm công việc',
      error: error.message,
    });
  }
};

// PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const updateFields = {};
    const { title, description, dueDate, priority, status } = req.body;

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Tiêu đề công việc (title) không được để trống',
        });
      }
      updateFields.title = title.trim();
    }

    if (description !== undefined) {
      updateFields.description = String(description).trim();
    }

    if (dueDate !== undefined) {
      if (Number.isNaN(Date.parse(dueDate))) {
        return res.status(400).json({
          success: false,
          message: 'Thời hạn (dueDate) không hợp lệ',
        });
      }
      updateFields.dueDate = new Date(dueDate);
    }

    if (priority !== undefined) {
      updateFields.priority = priority;
    }

    if (status !== undefined) {
      updateFields.status = status;
    }

    const updatedTask = await Task.findByIdAndUpdate(id, updateFields, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để cập nhật',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: updatedTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu cập nhật không hợp lệ',
        errors: Object.values(error.errors).map((e) => e.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi cập nhật công việc',
      error: error.message,
    });
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để xóa',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: deletedTask,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xóa công việc',
      error: error.message,
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};