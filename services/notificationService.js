const { sendInquiryEmail } = require('./emailService');

const notifyNewInquiry = async (inquiry) => {
  try {
    return await sendInquiryEmail(inquiry);
  } catch (error) {
    console.error(`Inquiry notification failed: ${error.message}`);
    return {
      sent: false,
      reason: error.message,
    };
  }
};

module.exports = {
  notifyNewInquiry,
};