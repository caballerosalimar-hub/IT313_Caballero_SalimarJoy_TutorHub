
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Linking,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const faqs = [
  {
    question: 'How do I find a tutoring session?',
    answer:
      'Go to the Explore tab to browse available tutoring sessions. You can search by subject and filter sessions by category.',
  },
  {
    question: 'How do I book a tutoring session?',
    answer:
      'Open a tutoring session from Explore and follow the booking instructions on its details page.',
  },
  {
    question: 'Where can I see my bookings?',
    answer:
      'Open the My Bookings tab to view your current tutoring bookings.',
  },
  {
    question: 'Can I cancel a booking?',
    answer:
      'Open My Bookings, select the booking you want to cancel, and use the cancellation option if available.',
  },
  {
    question: 'How do I update my account information?',
    answer:
      'Go to Profile and open Personal Information or Student Information to manage your details.',
  },
];

export default function HelpSupportScreen() {
  const navigation = useNavigation();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const openEmail = async () => {
    const email = 'tutorhub.support@gmail.com';
    const url = `mailto:${email}`;

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          'Email Unavailable',
          'No email application is available on this device.'
        );
      }
    } catch {
      Alert.alert(
        'Error',
        'Unable to open your email application.'
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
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

        <Text style={styles.headerTitle}>Help and Support</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.iconContainer}>
          <Ionicons
            name="help-buoy-outline"
            size={40}
            color="#708B72"
          />
        </View>

        <Text style={styles.title}>How Can We Help?</Text>

        <Text style={styles.description}>
          Find answers to common questions about using TutorHub.
        </Text>

        {/* FAQ */}
        <Text style={styles.sectionTitle}>
          Frequently Asked Questions
        </Text>

        <View style={styles.faqCard}>
          {faqs.map((faq, index) => {
            const expanded = expandedIndex === index;

            return (
              <Pressable
                key={index}
                style={[
                  styles.faqItem,
                  index === faqs.length - 1 && styles.lastFaqItem,
                ]}
                onPress={() =>
                  setExpandedIndex(expanded ? null : index)
                }
              >
                <View style={styles.questionRow}>
                  <Text style={styles.question}>
                    {faq.question}
                  </Text>

                  <Ionicons
                    name={
                      expanded
                        ? 'chevron-up'
                        : 'chevron-down'
                    }
                    size={19}
                    color="#708B72"
                  />
                </View>

                {expanded && (
                  <Text style={styles.answer}>
                    {faq.answer}
                  </Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Contact Support */}
        <Text style={styles.sectionTitle}>Contact Support</Text>

        <View style={styles.contactCard}>
          <View style={styles.contactIcon}>
            <Ionicons
              name="mail-outline"
              size={23}
              color="#708B72"
            />
          </View>

          <View style={styles.contactText}>
            <Text style={styles.contactTitle}>Email Support</Text>
            <Text style={styles.contactDescription}>
              Contact us for questions or assistance.
            </Text>
          </View>

          <Pressable
            style={styles.contactButton}
            onPress={openEmail}
          >
            <Text style={styles.contactButtonText}>Email</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          TutorHub · Campus Peer Tutoring App
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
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
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginBottom: 12,
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 16,
    marginBottom: 26,
  },
  faqItem: {
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  lastFaqItem: {
    borderBottomWidth: 0,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  question: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#263A2D',
    lineHeight: 19,
  },
  answer: {
    fontSize: 12,
    color: '#777777',
    lineHeight: 19,
    marginTop: 12,
    paddingRight: 12,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    gap: 12,
  },
  contactIcon: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#263A2D',
  },
  contactDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
    lineHeight: 16,
  },
  contactButton: {
    backgroundColor: '#708B72',
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 8,
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {
    textAlign: 'center',
    color: '#AAAAAA',
    fontSize: 12,
    marginTop: 28,
  },
});
