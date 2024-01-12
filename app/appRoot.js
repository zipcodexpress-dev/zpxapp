/**
 * Created by liuyu on 2017/7/3.
 */

import { Navigation } from 'react-native-navigation';
import thunk from 'redux-thunk';
import * as reducers from './reducers';
import { registerScreens } from './components';
import './config';
import { createStore, applyMiddleware, combineReducers } from 'redux';
import { Provider } from 'react-redux';
//import {PermissionsAndroid} from 'react-native';
import { Platform,PermissionsAndroid } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-community/async-storage';
const createStoreWithMiddleware = applyMiddleware(thunk)(createStore);
const reducer = combineReducers(reducers);
const store = createStoreWithMiddleware(reducer);
//import SplashScreen from 'react-native-splash-screen';







//registerScreens();

export default class AppRoot {
  constructor() {
    this._prepareStart();
    this.requestUserPermission();
    this.requestPermissionsAndroid();
	// this.initialNotificationListener = firebase.notifications().getInitialNotification().then((notificationOpen: NotificationOpen) => {
      // alert("Getting initial Notification")
    // });
    // this.notificationOpenedListener = firebase.notifications().onNotificationOpened((notificationOpen: NotificationOpen) => {
      // alert("onNotificationOpened triggered")
    // });
    // this.notificationListener = firebase.notifications().onNotification((notification: Notification) => {
      // alert("onNotification triggered")
    // });
    // this.onMessageListener = firebase.messaging().onMessage(async (remoteMessage) => {
      // alert("onMessage triggered")
    // });
  }

  async requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
      this.getToken();
    } else {
      this.checkPermission();
    }
	//console.log('PermissionsAndroid status:', PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
  }

  async requestPermissionsAndroid() {
	  if (Platform.OS === 'android') {
       //PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
	   PermissionsAndroid.request('android.permission.POST_NOTIFICATIONS');
	  }

  }

  async getToken() {
    let deviceToken = await AsyncStorage.getItem('zipcodexpress@device-token');
    if (deviceToken == null || deviceToken === undefined) {
      messaging()
        .getToken()
        .then(async token => {
          console.log('token:', token);
          // TODO: Save device to server
          await AsyncStorage.setItem('zipcodexpress@device-token', token);
          global.deviceToken = token;
        });
    } else {
      console.log('token:', deviceToken);
      global.deviceToken = deviceToken;
    }
  }

  async checkPermission() {
    const authStatus = await messaging().hasPermission();
    switch (authStatus) {
      case -1:
        // console.log('NOT_DETERMINED');
        break;

      case 0:
        // console.log('DENIED');
        break;

      case 1:
        // console.log('AUTHORIZED');
        break;

      case 2:
        // console.log('PROVISIONAL');
        break;

      default:
        break;
    }
  }
 // async messaging().getInitialNotification().then((remoteMessage) => {
	   // //console.log(remoteMessage);
	 // } );
 // async messaging().onMessage( (remoteMessage)=>{ 
   // //console.log(remoteMessage);
 // } );
 // async messaging().onNotificationOpenedApp((remoteMessage) => { 
   // //console.log(remoteMessage);
 // } );


  _prepareStart() {
    registerScreens(store, Provider);
    Navigation.events().registerAppLaunchedListener(async () => {
      //  _prepareStart() {
      //do some promise
      storage
        .load({
          key: 'isLogin',
        })
        .then(ret => {
          console.log(ret);
          if (ret) {
            storage
              .load({
                key: 'userInfo',
              })
              .then(ret => {
                userInfo = ret;
                //this.startHaveLogin()
                this.startHaveLogin('zippora');
                // storage.load({
                //     key:'serviceMode'
                // }).then(ret => {
                //     this.startHaveLogin(ret);
                // }).catch(err => {
                //    this.startLogin()
                // });
              })
              .catch(err => {
                this.startLogin();
              });
          } else {
            this.startLogin();
          }
        })
        .catch(err => {
          console.log(err);
          this.startLogin();
        });
    });
  }


  startLogin() {
    Navigation.setRoot({
      root: {
        stack: {
          id: 'Stack.Home',
          children: [
            {
              component: {
                id: 'Login',
                name: 'Login',
              },
            },
          ],
        }
      }
    });

  }

  startHaveLogin(mode) {
    if (mode === 'ziplocker') {
      Navigation.setRoot({
        root: {
          stack: {
            id: 'Stack.Home3',
            children: [
              {
                component: {
                  id: 'ZipLockerHome',
                  name: 'ZipLockerHome',
                },
              },
            ],
          }
        }
      });
      // Navigation.startSingleScreenApp({
      //     screen: {
      //       screen: 'ZipLockerHome',
      //       navigatorStyle: navigatorStyle,
      //     },
      //     drawer: {
      //       left: {
      //         // optional, define if you want a drawer from the left
      //         screen: 'DrawerScreen',
      //       },
      //       style: {
      //         drawerShadow: false,
      //         leftDrawerWidth: 60,
      //         contentOverlayColor: 'rgba(0,0,0,0.25)',
      //       },
      //       disableOpenGesture: false, // optional, can the drawer be opened with a swipe instead of button
      //     },
      //     appStyle: {
      //       orientation: 'portrait', // Sets a specific orientation to the entire app. Default: 'auto'. Supported values: 'auto', 'landscape', 'portrait'
      //       hideBackButtonTitle: true,
      //     },
      //   });
    } else {
      Navigation.setRoot({
        root: {
          stack: {
            id: 'Stack.Home2',
            children: [
              {
                component: {
                  id: 'ZipporaHome',
                  name: 'ZipporaHome',
                },
              },
            ],
          }
        }
      });
      //   Navigation.startSingleScreenApp({
      //     screen: {
      //       screen: 'ZipporaHome',
      //       navigatorStyle: navigatorStyle,
      //     },
      //     appStyle: {
      //       orientation: 'portrait', // Sets a specific orientation to the entire app. Default: 'auto'. Supported values: 'auto', 'landscape', 'portrait'
      //       hideBackButtonTitle: true,
      //     },
      // drawer: {
      //     left: { // optional, define if you want a drawer from the left
      //         screen: 'DrawerScreen',
      //     },
      //     style: {
      //         drawerShadow: false,
      //         leftDrawerWidth: 60,
      //         contentOverlayColor: 'rgba(0,0,0,0.25)',
      //     },
      //     disableOpenGesture: false // optional, can the drawer be opened with a swipe instead of button
      // },

    }
  }
}