
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../utils/supabase';

export default function PersonalInformationScreen() {
  const navigation = useNavigation();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        Alert.alert('Session Expired', 'Please log in again.');
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, email')
        .eq('id', user.id)
        .single();

      if (error) throw error;

      setFullName(data.full_name ?? '');
      setEmail(data.email ?? user.email ?? '');
    } catch (error) {
      Alert.alert(
        'Unable to Load Profile',
        error instanceof Error ? error.message : 'Something went wrong.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!fullName.trim()) {
      Alert.alert('Missing Information', 'Please enter your full name.');
      return;
    }

    try {
      setSaving(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { error } = await supabase
        .from('profiles')
        .update({ full_name: fullName.trim() })
        .eq('id', user.id);

      if (error) throw error;

      const { error: metadataError } = await supabase.auth.updateUser({
        data: { full_name: fullName.trim() },
      });

      if (metadataError) throw metadataError;

      setEditing(false);
      Alert.alert('Success', 'Your personal information has been updated.');
    } catch (error) {
      Alert.alert(
        'Update Failed',
        error instanceof Error ? error.message : 'Something went wrong.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#708B72" />
          <Text style={styles.loadingText}>Loading information...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={23} color="#263A2D" />
          </Pressable>

          <Text style={styles.title}>Personal Information</Text>
          <Text style={styles.subtitle}>
            View and manage your personal details.
          </Text>
        </View>

        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={45} color="#708B72" />
          </View>
          <Text style={styles.avatarCaption}>Your Profile</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Basic Information</Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={[
              styles.input,
              !editing && styles.disabledInput,
            ]}
            value={fullName}
            onChangeText={setFullName}
            editable={editing}
            placeholder="Enter your full name"
            placeholderTextColor="#999999"
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={email}
            editable={false}
          />

          <Text style={styles.helperText}>
            Your email address is linked to your registered account.
          </Text>

          {editing ? (
            <View style={styles.buttonRow}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setEditing(false);
                  loadProfile();
                }}
                disabled={saving}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.saveButton}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.saveText}>Save Changes</Text>
                )}
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={styles.editButton}
              onPress={() => setEditing(true)}
            >
              <Ionicons name="create-outline" size={18} color="#FFFFFF" />
              <Text style={styles.editText}>Edit Information</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#263A2D',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
  },
  avatarContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: '#E9EFE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCaption: {
    fontSize: 13,
    color: '#777777',
    marginTop: 10,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#263A2D',
    marginBottom: 22,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444444',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#D9DFD7',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#263A2D',
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  disabledInput: {
    backgroundColor: '#F5F6F2',
    color: '#777777',
  },
  helperText: {
    fontSize: 12,
    color: '#999999',
    marginTop: -10,
    marginBottom: 20,
  },
  editButton: {
    height: 50,
    backgroundColor: '#708B72',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D9DFD7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: '#555555',
    fontWeight: '600',
  },
  saveButton: {
    flex: 1.5,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#708B72',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '700',
    
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#777777',
    marginTop: 12,
    fontSize: 14,
  },
});
