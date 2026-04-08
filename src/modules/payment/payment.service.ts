import AppError from '../../utils/AppError';
import Payment from './payment.model';
import Enrollment from '../enrollment/enrollment.model';
import config from '../../config';

// Pseudo implementation of SSLCommerz server-side verification
const initializePayment = async (payload: any) => {
  const { amount, courseId, studentId, studentName, studentEmail } = payload;
  
  // Real implementation would use SSLCommerz Node SDK
  const transactionId = `txn_${Date.now()}`;
  
  const payment = await Payment.create({
    transactionId,
    course: courseId,
    student: studentId,
    amount,
    status: 'pending',
    gateway: 'sslcommerz'
  });

  // Mock return url for payment gateway
  return {
    gatewayUrl: `https://sandbox.sslcommerz.com/pay/${transactionId}`,
    transactionId
  };
};

const verifyPayment = async (transactionId: string) => {
  const payment = await Payment.findOne({ transactionId });
  if (!payment) throw new AppError(404, 'Payment not found');

  // Verify status from SSLCommerz API
  // const sslResponse = await fetch(...)
  const isVerified = true; // mocking true

  if (isVerified) {
    payment.status = 'completed';
    await payment.save();

    // Update enrollment status
    await Enrollment.findOneAndUpdate(
      { student: payment.student, course: payment.course },
      { status: 'active', payment: payment._id }
    );
  } else {
    payment.status = 'failed';
    await payment.save();
    throw new AppError(400, 'Payment verification failed');
  }

  return payment;
};

export const PaymentService = {
  initializePayment,
  verifyPayment
};
