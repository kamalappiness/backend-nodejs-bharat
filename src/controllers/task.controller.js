import { getTasks, bulkUpdateStatus } from '../services/task.service.js';

export const listTasks = async (req, res, next) => {
  try {
    const result = await getTasks(req.query);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

export const bulkStatus = async (req, res, next) => {
  try {
    const result = await bulkUpdateStatus({ updates: req.body.updates });
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};
