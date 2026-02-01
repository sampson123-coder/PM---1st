import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';

// Configure how notifications are handled when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

const STORAGE_KEY = '@gym_reminder_time';

export default function App() {
  const [reminderTime, setReminderTime] = useState(null);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const notificationListener = useRef();
  const responseListener = useRef();

  // Load saved time and set up notifications on app start
  useEffect(() => {
    loadSavedTime();
    registerForPushNotificationsAsync();

    // Listen for notifications while app is open
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('Notification received:', notification);
    });

    // Listen for user interaction with notification
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('Notification response:', response);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  // Load saved reminder time from storage
  const loadSavedTime = async () => {
    try {
      const savedTime = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTime !== null) {
        const time = new Date(savedTime);
        setReminderTime(time);
        await scheduleNotification(time);
      }
    } catch (error) {
      console.error('Error loading saved time:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save reminder time to storage
  const saveTime = async (time) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, time.toISOString());
    } catch (error) {
      console.error('Error saving time:', error);
    }
  };

  // Register for push notifications
  async function registerForPushNotificationsAsync() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('gym-reminder', {
        name: 'Gym Reminder',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF6B35',
        sound: 'default',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Please enable notifications to receive gym reminders!',
          [{ text: 'OK' }]
        );
        return;
      }
    } else {
      console.log('Must use physical device for notifications');
    }
  }

  // Schedule daily notification at the specified time
  const scheduleNotification = async (time) => {
    // Cancel any existing notifications
    await Notifications.cancelAllScheduledNotificationsAsync();

    const hour = time.getHours();
    const minute = time.getMinutes();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Time to Hit the Gym! 💪",
        body: "Your workout is calling! Let's crush those goals today!",
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: {
        hour: hour,
        minute: minute,
        repeats: true,
        channelId: 'gym-reminder',
      },
    });

    console.log(`Notification scheduled for ${hour}:${minute.toString().padStart(2, '0')}`);
  };

  // Handle time picker change
  const onTimeChange = async (event, selectedTime) => {
    setShowTimePicker(Platform.OS === 'ios');

    if (event.type === 'dismissed') {
      return;
    }

    if (selectedTime) {
      setReminderTime(selectedTime);
      await saveTime(selectedTime);
      await scheduleNotification(selectedTime);

      Alert.alert(
        'Reminder Set! 🎯',
        `You'll be reminded to hit the gym at ${formatTime(selectedTime)} every day!`,
        [{ text: 'Let\'s Go!' }]
      );
    }
  };

  // Format time for display
  const formatTime = (date) => {
    if (!date) return '';
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  };

  // Clear the reminder
  const clearReminder = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await AsyncStorage.removeItem(STORAGE_KEY);
    setReminderTime(null);
    Alert.alert('Reminder Cleared', 'Your gym reminder has been removed.');
  };

  // Test notification immediately
  const testNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Time to Hit the Gym! 💪",
        body: "Your workout is calling! Let's crush those goals today!",
        sound: true,
      },
      trigger: { seconds: 2 },
    });
    Alert.alert('Test Sent!', 'You\'ll receive a test notification in 2 seconds.');
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.emoji}>🏋️</Text>
        <Text style={styles.title}>Gym Reminder</Text>
        <Text style={styles.subtitle}>Never miss a workout!</Text>
      </View>

      {/* Current Reminder Display */}
      <View style={styles.reminderCard}>
        {reminderTime ? (
          <>
            <Text style={styles.reminderLabel}>Daily Reminder Set For</Text>
            <Text style={styles.reminderTime}>{formatTime(reminderTime)}</Text>
          </>
        ) : (
          <>
            <Text style={styles.reminderLabel}>No Reminder Set</Text>
            <Text style={styles.reminderHint}>Tap below to set your gym time!</Text>
          </>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => setShowTimePicker(true)}
        >
          <Text style={styles.primaryButtonText}>
            {reminderTime ? 'Change Time' : 'Set Reminder Time'}
          </Text>
        </TouchableOpacity>

        {reminderTime && (
          <>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={testNotification}
            >
              <Text style={styles.secondaryButtonText}>Test Notification</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.dangerButton}
              onPress={clearReminder}
            >
              <Text style={styles.dangerButtonText}>Clear Reminder</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Time Picker */}
      {showTimePicker && (
        <DateTimePicker
          value={reminderTime || new Date()}
          mode="time"
          is24Hour={false}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onTimeChange}
        />
      )}

      {/* Motivational Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>💪 Consistency is key! 💪</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
  },
  reminderCard: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#0f3460',
  },
  reminderLabel: {
    fontSize: 16,
    color: '#888',
    marginBottom: 10,
  },
  reminderTime: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e94560',
  },
  reminderHint: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  buttonContainer: {
    gap: 15,
  },
  primaryButton: {
    backgroundColor: '#e94560',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#0f3460',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  dangerButton: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e94560',
  },
  dangerButtonText: {
    color: '#e94560',
    fontSize: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  footerText: {
    color: '#444',
    fontSize: 14,
  },
});
