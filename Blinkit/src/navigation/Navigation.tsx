import {View, Text} from 'react-native';
import React, {FC} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import SplashScreen from '@features/auth/SplashScreen';
import { navigationRef } from '@utils/NavigationUtils';
import DeliveryLogin from '@features/auth/DeliveryLogin';
import CustomerLogin from '@features/auth/CustomerLogin';
import ProductDashboard from '@features/dashboard/ProductDashboard';
import DeliveryDashboard from '@features/delivery/DeliveryDashboard';
import ProductCategories from '@features/category/ProductCategories';

const stack = createNativeStackNavigator();

const Navigation: FC = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{headerShown: false}}>
        <stack.Screen name="SplashScreen" component={SplashScreen} />
        <stack.Screen name="ProductDashboard" component={ProductDashboard} />
        <stack.Screen name="ProductCategories" component={ProductCategories} />
        <stack.Screen name="DeliveryDashboard" component={DeliveryDashboard} />
        <stack.Screen
        options={{
          animation:'fade'
        }}
        name="DeliveryLogin" component={DeliveryLogin} />
        <stack.Screen 
        options={{
          animation:'fade'
        }}
        name="CustomerLogin" component={CustomerLogin} />
        
      </stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
 
