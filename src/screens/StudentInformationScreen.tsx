
import React, { useCallback, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import {
  useNavigation,
  useFocusEffect,
} from '@react-navigation/native';

import { supabase } from '../utils/supabase';

export default function StudentInformationScreen() {
  const navigation = useNavigation();

  const [fullName, setFullName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [course, setCourse] = useState('');
  const [yearLevel, setYearLevel] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load saved student information whenever the screen opens.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadStudentInformation = async () => {
        try {
          setLoading(true);

          const {
            data: { user },
            error,
          } = await supabase.auth.getUser();

          if (error) throw error;

          if (!user) {
            throw new Error('Please log in again.');
          }

          const metadata = user.user_metadata ?? {};

          if (active) {
            setFullName(metadata.full_name ?? '');
            setStudentNumber(metadata.student_number ?? '');
            setCourse(metadata.course ?? '');
            setYearLevel(metadata.year_level ?? '');
          }
        } catch (error) {
          if (active) {
            Alert.alert(
              'Unable to Load Information',
              error instanceof Error
                ? error.message
                : 'Something went wrong.'
            );
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      };

      loadStudentInformation();

      return () => {
        active = false;
      };
    }, [])
  );

  const handleSave = async () => {
    if (!fullName.trim()) {
      Alert.alert('Required', 'Please enter your full name.');
      return;
    }

    try {
      setSaving(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        throw new Error('Please log in again.');
      }

      // Save student information to Supabase Auth metadata.
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          full_name: fullName.trim(),
          student_number: studentNumber.trim(),
          course: course.trim(),
          year_level: yearLevel.trim(),
        },
      });

      if (updateError) throw updateError;

      // Synchronize the full name with the profiles table.
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          full_name: fullName.trim(),
        })
        .eq('id', user.id);

      if (profileError) throw profileError;

      Alert.alert(
        'Success',
        'Your student information has been saved successfully.'
      );
    } catch (error) {
      Alert.alert(
        'Save Failed',
        error instanceof Error
          ? error.message
          : 'Unable to save your information.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#708B72" />
        <Text style={styles.loadingText}>
          Loading information...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#263A2D"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Student Information
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.iconContainer}>
          <Ionicons
            name="school-outline"
            size={38}
            color="#708B72"
          />
        </View>

        <Text style={styles.title}>Academic Details</Text>

        <Text style={styles.description}>
          Enter and update your student information.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>

          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
            placeholderTextColor="#AAAAAA"
            editable={!saving}
          />

          <Text style={styles.label}>Student Number</Text>

          <TextInput
            style={styles.input}
            value={studentNumber}
            onChangeText={setStudentNumber}
            placeholder="Enter your student number"
            placeholderTextColor="#AAAAAA"
            editable={!saving}
          />

          <Text style={styles.label}>Course / Program</Text>

          <TextInput
            style={styles.input}
            value={course}
            onChangeText={setCourse}
            placeholder="Enter your course"
            placeholderTextColor="#AAAAAA"
            editable={!saving}
          />

          <Text style={styles.label}>Year Level</Text>

          <TextInput
            style={styles.input}
            value={yearLevel}
            onChangeText={setYearLevel}
            placeholder="e.g. 1st Year"
            placeholderTextColor="#AAAAAA"
            editable={!saving}
          />

          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.pressed,
              saving && styles.disabledButton,
            ]}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>
                Save Changes
              </Text>
            )}
          </Pressable>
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
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F8F8F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#777777',
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    marginRight: 15,
    padding: 4,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#263A2D',
  },
  content: {
    padding: 22,
    paddingBottom: 35,
  },
  iconContainer: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#263A2D',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444444',
    marginBottom: 8,
    marginTop: 13,
  },
  input: {
    backgroundColor: '#F8F8F4',
    borderWidth: 1,
    borderColor: '#E5E8E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: '#263A2D',
  },
  saveButton: {
    backgroundColor: '#708B72',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 27,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
  disabledButton: {
    opacity: 0.6,
  },
});
