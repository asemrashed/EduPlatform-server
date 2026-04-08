import express from 'express';
import { PaymentController } from './payment.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/init', auth('student'), PaymentController.initializePayment);
router.post('/verify', auth('student'), PaymentController.verifyPayment);

export const PaymentRoutes = router;
