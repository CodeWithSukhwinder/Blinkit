import {Alert, StyleSheet, Text, View} from 'react-native';
import React, {FC, useState} from 'react';
import {resetAndNavigate} from '@utils/NavigationUtils';
import {deliveryLogin} from '@service/authService';
import CustomSafeAreaView from '@components/global/CustomSafeAreaView';
import {ScrollView, GestureHandlerRootView} from 'react-native-gesture-handler';
import {screenHeight} from '@utils/Scaling';
import LottieView from 'lottie-react-native';
import CustomText from '@components/ui/CustomText';
import {Fonts} from '@utils/Constants';
import CustomInput from '@components/ui/CustomInput';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {RFValue} from 'react-native-responsive-fontsize';
import CustomButton from '@components/ui/CustomButton';

const DeliveryLogin: FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await deliveryLogin(email, password);
      resetAndNavigate('DeliveryDashboard');
    } catch (error) {
      Alert.alert('Login Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <CustomSafeAreaView>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag">
          <View style={styles.lottieContainer}>
            <LottieView
              autoPlay
              loop
              style={styles.lottie}
              source={require('@assets/animations/delivery_man.json')}
            />
          </View>
          <CustomText
            variant="h3"
            fontFamily={Fonts.Bold}
            style={styles.titleText}>
            Delivery Partner Portal
          </CustomText>
          <CustomText variant="h6" style={styles.text} fontFamily={Fonts.Bold}>
            Faster than Flash⚡
          </CustomText>
          <CustomInput
            onChangeText={setEmail}
            value={email}
            left={
              <Ionicons
                name="mail"
                color="#F8890E"
                style={{marginLeft: 10}}
                size={RFValue(18)}
              />
            }
            placeholder="Email"
            inputMode="email"
            right={false}
          />
           <CustomInput
            onChangeText={setPassword}
            value={password}
            left={
              <Ionicons
                name="mail"
                color="#F8890E"
                style={{ marginLeft: 10 }}
                size={RFValue(18)}
              />
            }
            placeholder="Password"
            secureTextEntry
            right={false}
          />
          <CustomButton
          disabled={email.length==0 ||password.length<8}
          title='Login'
          onPress={handleLogin}
          loading={loading}/>
        </ScrollView>
      </CustomSafeAreaView>
    </GestureHandlerRootView>
  );
};

export default DeliveryLogin;

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    // justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  lottieContainer: {
    height: screenHeight * 0.2,
    width: '45%',
    // backgroundColor:'red'
    // marginBottom: 20,
  },
  lottie: {
    height: '100%',
    width: '100%',
  },
  titleText: {
    marginBottom: 10,
    textAlign: 'center',
  },
  text: {
    marginTop: 2,
    marginBottom: 25,
    opacity: 0.8,
    textAlign: 'center',
  },
});
