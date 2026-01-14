import React, { useState, useEffect } from 'react';
import dropin from "braintree-web-drop-in"


const BraintreeDropIn = ({ clientToken, onPaymentMethodReceived, amount }) => {
  const [instance, setInstance] = useState(null);


  
  useEffect(() => {
    if (!clientToken) return;

    const setupDropIn = async () => {
        const dropInInstance = await dropin.create({
            authorization: clientToken,
            container: '#dropin-container'
          });
                 

      setInstance(dropInInstance);
      dropInInstance.on('paymentMethodRequestable', (event) => {
        // Enable your submit button or handle other UI changes
      });
    };

    setupDropIn();

    return () => {
      if (instance) {
        instance.teardown();
      }
    };
  }, [clientToken]);

  const handlePayment = async () => {
    if (!instance) return;

    const { nonce } = await instance.requestPaymentMethod();

    // Send nonce to your server for further processing
    onPaymentMethodReceived({ nonce, amount });
  };

  return (
    <div>
      <div id="dropin-container"></div>
      <button onClick={handlePayment} style={{}}>Submit Payment</button>
    </div>
  );
};

export default BraintreeDropIn;
