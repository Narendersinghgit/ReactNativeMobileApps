import React from 'react';
import {
  View,
  Button,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import RNImmediatePhoneCall from 'react-native-immediate-phone-call';

const App = () => {
  const makeDirectCall = async phoneNumber => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CALL_PHONE,
        {
          title: 'Call Permission',
          message: 'This app needs access to make phone calls.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        RNImmediatePhoneCall.immediatePhoneCall(phoneNumber);
      } else {
        console.log('Call permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Direct Call" onPress={() => makeDirectCall("9540928439")} />
    </View>
  );
};

export default App;
