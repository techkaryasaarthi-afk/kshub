import { Router } from 'express';
import { NewsletterController } from '../controllers/newsletter.controller.js';

const router = Router();

router.post('/subscribe', NewsletterController.subscribe);

export default router;

