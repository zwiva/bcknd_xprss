import bcrypt from '../../../shared/services/bcrypt.service.js';
import mysql from '../../../shared/services/mysql.service.js';
import jwt from "../../../shared/services/jwt.service.js";
import usersService from '../../users/services/users.service.js';

const get = async () => {
  return 'Hello world!';
}

const post = async (body) => {
  return body;
}

const hash = async (data) => {
  return await bcrypt.hashData(data);
}

export default {
  get,
  post,
  hash
}