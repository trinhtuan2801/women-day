// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { collection, deleteDoc, doc, getDocs, getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyBQFHTdfjQJLXzk_vKPHdBCiOCrJBe9xFE',
  authDomain: 'khoot-cede2.firebaseapp.com',
  databaseURL: 'https://khoot-cede2-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'khoot-cede2',
  storageBucket: 'khoot-cede2.firebasestorage.app',
  messagingSenderId: '739511963375',
  appId: '1:739511963375:web:eb99b4e0ba00909aa9d51a',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const optionCollectionRef = collection(db, 'options');
export const voterCollectionRef = collection(db, 'voters');

export async function deleteCollection(collectionName: 'options' | 'voters') {
  const querySnapshot = await getDocs(collection(db, collectionName));

  const deletePromises = querySnapshot.docs.map((docSnapshot) =>
    deleteDoc(doc(db, collectionName, docSnapshot.id)),
  );

  await Promise.all(deletePromises);
}
