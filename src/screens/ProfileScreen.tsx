
import React, { useCallback, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import {
  useNavigation,
  useFocusEffect,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { supabase } from '../utils/supabase';
import type { RootStackParamList } from '../navigation/RootNavigator';

export default function ProfileScreen() {
  const [loading, setLoading] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [name, setName] = useState('Student');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Reload profile whenever this screen receives focus.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadProfile = async () => {
        try {
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError) throw userError;
          if (!user) return;

          const { data, error } = await supabase
            .from('profiles')
            .select('full_name, email, avatar_url')
            .eq('id', user.id)
            .maybeSingle();

          if (error) throw error;

          if (active) {
            setName(
              data?.full_name ||
              user.user_metadata?.full_name ||
              'Student'
            );

            setEmail(data?.email || user.email || '');
            setAvatarUrl(data?.avatar_url || null);
          }
        } catch (error) {
          console.error('Unable to load profile:', error);
        }
      };

      loadProfile();

      return () => {
        active = false;
      };
    }, [])
  );

  // Select and upload a profile picture.
  const handleChangePhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'TutorHub needs access to your photo library to select a profile picture.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const image = result.assets[0];

      setUploadingPhoto(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      // Convert the selected image into uploadable data.
      const response = await fetch(image.uri);
      const arrayBuffer = await response.arrayBuffer();

      const contentType = image.mimeType || 'image/jpeg';
      const extension = contentType.split('/')[1] || 'jpg';

      // Store the image inside the user's own folder.
      const filePath =
        `${user.id}/avatar-${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, arrayBuffer, {
          contentType,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Get the public URL of the uploaded image.
      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      const newAvatarUrl = publicUrlData.publicUrl;

      // Save the URL in the user's profile record.
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: newAvatarUrl })
        .eq('id', user.id);

      if (updateError) throw updateError;

      setAvatarUrl(newAvatarUrl);

      Alert.alert(
        'Success',
        'Your profile picture has been updated.'
      );
    } catch (error) {
      console.error('Profile photo upload failed:', error);

      Alert.alert(
        'Upload Failed',
        error instanceof Error
          ? error.message
          : 'Unable to upload your profile picture.'
      );
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of TutorHub?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);

              const { error } = await supabase.auth.signOut();

              if (error) throw error;

              navigation.getParent()?.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            } catch (error) {
              Alert.alert(
                'Logout Failed',
                error instanceof Error
                  ? error.message
                  : 'Something went wrong.'
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>
            Manage your personal information and account.
          </Text>
        </View>

        <View style={styles.profileCard}>
          <Pressable
            style={styles.avatarContainer}
            onPress={handleChangePhoto}
            disabled={uploadingPhoto}
          >
            <View style={styles.avatar}>
              {avatarUrl ? (
                <Image
                  source={{ uri: avatarUrl }}
                  style={styles.avatarImage}
                />
              ) : (
                <Ionicons
                  name="person"
                  size={42}
                  color="#708B72"
                />
              )}

              {uploadingPhoto && (
                <View style={styles.avatarLoading}>
                  <ActivityIndicator color="#FFFFFF" />
                </View>
              )}
            </View>

            <View style={styles.cameraBadge}>
              <Ionicons
                name="camera"
                size={15}
                color="#FFFFFF"
              />
            </View>
          </Pressable>

          <Text style={styles.changePhotoText}>
            {uploadingPhoto ? 'Uploading photo...' : 'Change profile photo'}
          </Text>

          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>STUDENT</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Account Information
        </Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon="person-outline"
            label="Personal Information"
            onPress={() => navigation.navigate('PersonalInformation')}
          />

          <ProfileItem
            icon="mail-outline"
            label="Email Address"
            onPress={() => navigation.navigate('EmailAddress')}
          />

          <ProfileItem
            icon="school-outline"
            label="Student Information"
            onPress={() => navigation.navigate('StudentInformation')}
            last
          />
        </View>

        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon="notifications-outline"
            label="Notifications"
            onPress={() => navigation.navigate('Notifications')}
          />

          <ProfileItem
            icon="lock-closed-outline"
            label="Privacy and Security"
            onPress={() => navigation.navigate('PrivacySecurity')}
          />

          <ProfileItem
            icon="help-circle-outline"
            label="Help and Support"
            onPress={() => navigation.navigate('HelpSupport')}
            last
          />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.pressed,
          ]}
          onPress={handleLogout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#C45B55" />
          ) : (
            <>
              <Ionicons
                name="log-out-outline"
                size={20}
                color="#C45B55"
              />
              <Text style={styles.logoutText}>Log Out</Text>
            </>
          )}
        </Pressable>

        <Text style={styles.version}>
          TutorHub Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileItem({
  icon,
  label,
  onPress,
  last = false,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.menuItem,
        last && styles.lastMenuItem,
        pressed && styles.menuItemPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.menuLeft}>
        <Ionicons
          name={icon}
          size={21}
          color="#708B72"
        />
        <Text style={styles.menuLabel}>{label}</Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#AAAAAA"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  content: {
    paddingBottom: 25,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#263A2D',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
    lineHeight: 20,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 28,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 44,
  },
  avatarLoading: {
   position: 'absolute',
top: 0,
right: 0,
bottom: 0,
left: 0,
    backgroundColor: 'rgba(38, 58, 45, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#708B72',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  changePhotoText: {
    fontSize: 12,
    color: '#708B72',
    fontWeight: '600',
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#263A2D',
    textAlign: 'center',
  },
  email: {
    fontSize: 14,
    color: '#888888',
    marginTop: 6,
  },
  roleBadge: {
    backgroundColor: '#E9EFE7',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13,
  },
  roleText: {
    color: '#708B72',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 15,
    paddingHorizontal: 16,
    marginBottom: 26,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuItemPressed: {
    opacity: 0.6,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  menuLabel: {
    fontSize: 14,
    color: '#444444',
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 13,
    gap: 9,
    borderWidth: 1,
    borderColor: '#F2E2E0',
  },
  pressed: {
    opacity: 0.7,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#C45B55',
  },
  version: {
    textAlign: 'center',
    color: '#AAAAAA',
    fontSize: 12,
    marginTop: 22,
  },
});
