
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

interface FeedbackMessageProps {
  message: string;
  type: 'success' | 'error';
}

export default function FeedbackMessage({
  message,
  type,
}: FeedbackMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        type === 'success'
          ? styles.success
          : styles.error,
      ]}
    >
      <Text style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  success: {
    backgroundColor: '#D4EDDA',
  },

  error: {
    backgroundColor: '#F8D7DA',
  },

  message: {
    fontSize: 14,
    color: '#222222',
    fontWeight: '500',
  },
});
