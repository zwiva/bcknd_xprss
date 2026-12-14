import { Router } from 'express';

import controller from '../controllers/health.controller.js';

const router = Router();
const PATH = '/health';

router.get(`${PATH}`, controller.get);
router.post(`${PATH}`, controller.post);
router.post(`${PATH}/hash`, controller.hash);

export default router;