import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import LoginScreen from './screens/LoginScreen';
import MenuScreen from './screens/MenuScreen';
import ProfileScreen from './screens/ProfileScreen';

export default function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('login'); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setScreen(currentUser ? 'menu' : 'login');
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  if (screen === 'profile') {
    return (
      <ProfileScreen
        user={user}
        onBackToMenu={() => setScreen('menu')}
      />
    );
  }

  return (
    <MenuScreen
      user={user}
      onGoToProfile={() => setScreen('profile')}
    />
  );
}