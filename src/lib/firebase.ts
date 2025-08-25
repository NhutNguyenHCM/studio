// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported, logEvent } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB81BC-WUDmD0cpqbuomk_2OpvwbV4erMs",
  authDomain: "thanhcoquangtri81ngaydem.firebaseapp.com",
  projectId: "thanhcoquangtri81ngaydem",
  storageBucket: "thanhcoquangtri81ngaydem.appspot.com",
  messagingSenderId: "563614756988",
  appId: "1:563614756988:web:9ba5d70f302db04ee0d9f9",
  measurementId: "G-483JE75W4Q"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const initializeAnalytics = () => {
    if (typeof window !== 'undefined') {
        isSupported().then(supported => {
            if (supported) {
                getAnalytics(app);
            }
        });
    }
};

const trackEvent = (eventName: string, params?: { [key: string]: any }) => {
    if (typeof window !== 'undefined') {
        isSupported().then(supported => {
            if (supported) {
                const analytics = getAnalytics(app);
                logEvent(analytics, eventName, params);
            }
        });
    }
};


export { app, initializeAnalytics, trackEvent };
