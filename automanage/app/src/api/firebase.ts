import Constants from "expo-constants";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const apiKey = Constants.expoConfig?.extra?.apiKey;
const authDomain = Constants.expoConfig?.extra?.authDomain;
const projectId = Constants.expoConfig?.extra?.projectId;
const storageBucket = Constants.expoConfig?.extra?.storageBucket;
const messagingSenderId = Constants.expoConfig?.extra?.messagingSenderId;
const appId = Constants.expoConfig?.extra?.appId;


const firebaseConfig = {
    apiKey: apiKey,
    authDomain: authDomain,
    projectId: projectId,
    storageBucket: storageBucket,
    messagingSenderId: messagingSenderId,
    appId: appId,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
