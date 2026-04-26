// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAxq5V2tu9RaWwJ6pHflIUwZvansvmK2Vs",
    authDomain: "rocky-mod.firebaseapp.com",
    projectId: "rocky-mod",
    storageBucket: "rocky-mod.firebasestorage.app",
    messagingSenderId: "231181460375",
    appId: "1:231181460375:web:9a2d82f89f359bc7519ad2",
    measurementId: "G-D421Z1QRY2"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Initialize Firestore Database
const db = firebase.firestore();
