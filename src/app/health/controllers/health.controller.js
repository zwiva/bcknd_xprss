import service from '../services/health.service.js';

const get = async (_, res) => {
  const response = await service.get();
  res.send(response);
}

const post = async (req, res) => {
  const response = await service.post(req.body);
  res.json(response);
}

const hash = async (req, res) => {
  const response = await service.hash(req.body.value);
  res.send(response);
}

export default {
  get,
  post,
  hash
}