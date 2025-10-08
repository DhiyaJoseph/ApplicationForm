export const initiatePayment = async (formData) => {
  return new Promise((resolve, reject) => {
    if (!window.Razorpay) {
      reject(new Error('Razorpay SDK not loaded. Please refresh and try again.'));
      return;
    }

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_I6851fsOcJE06H',
      amount: 5000, 
      currency: 'INR',
      name: 'Application Submission',
      description: 'Application Processing Fee',
      image: '',
      handler: function (response) {
        console.log('Payment successful:', response);
        alert(
          `✅ Payment successful!\n\nPayment ID: ${response.razorpay_payment_id}\nYour application has been submitted.`
        );
        resolve();
      },
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: '#2563eb',
      },
      modal: {
        ondismiss: function () {
          reject(new Error('Payment cancelled by user'));
        },
      },
    };

    const razorpayInstance = new window.Razorpay(options);
    razorpayInstance.open();
  });
};