
import React from 'react';
import { router } from 'expo-router';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  background: '#0B1420',
  surface: '#142438',
  surfaceLight: '#1C3047',
  primary: '#55D6E8',
  white: '#FFFFFF',
  muted: '#A9BACB',
  border: '#294158',
};

function FeatureCard({
  icon,
  title,
  description,
  onPress,
}: {
  icon: string;
  title: string;
  description: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.featureCard,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
    >
      <Text style={styles.featureIcon} accessible={false}>
        {icon}
      </Text>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const showComingSoon = (feature: string) => {
    Alert.alert(
      'DRISHTI AI',
      `${feature} is our next development milestone.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand header */}
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>D</Text>
          </View>

          <View style={styles.brandText}>
            <Text style={styles.brandName}>DRISHTI AI</Text>
            <Text style={styles.tagline}>
              See the world differently.
            </Text>
          </View>
        </View>

        {/* Welcome section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.eyebrow}>YOUR ACCESSIBILITY COMPANION</Text>
          <Text style={styles.heading}>
            Understand your{'\n'}surroundings.
          </Text>
          <Text style={styles.subtitle}>
            AI-powered assistance to help you explore the
            world around you.
          </Text>
        </View>

        {/* Main vision action */}
        <Pressable
          style={({ pressed }) => [
            styles.cameraCard,
            pressed && styles.pressed,
          ]}
          onPress={() => router.push('/vision')}
          accessibilityRole="button"
          accessibilityLabel="Describe my surroundings. AI vision."
        >
          <View style={styles.cameraIconContainer}>
            <Text style={styles.cameraIcon} accessible={false}>
              ◉
            </Text>
          </View>

          <Text style={styles.cameraTitle}>
            Describe my surroundings
          </Text>
          <Text style={styles.cameraDescription}>
            Capture an image and let AI describe what it sees.
          </Text>

          <View style={styles.cameraAction}>
            <Text style={styles.cameraActionText}>
              START VISION
            </Text>
            <Text style={styles.arrow}>→</Text>
          </View>
        </Pressable>

        {/* Additional features */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore DRISHTI</Text>
          <Text style={styles.sectionCaption}>
            Your everyday assistance
          </Text>
        </View>

        <View style={styles.featureGrid}>
          <FeatureCard
            icon="▤"
            title="Read text"
            description="Read signs and documents"
            onPress={() => showComingSoon('Text Reader')}
          />

          <FeatureCard
            icon="◖"
            title="Voice help"
            description="Ask questions and listen"
            onPress={() => showComingSoon('Voice Assistant')}
          />
        </View>

        {/* Accessibility section */}
        <Pressable
          style={styles.settingsCard}
          onPress={() => showComingSoon('Accessibility Settings')}
          accessibilityRole="button"
          accessibilityLabel="Accessibility settings"
        >
          <Text style={styles.settingsIcon} accessible={false}>
            ⚙
          </Text>
          <View style={styles.settingsText}>
            <Text style={styles.settingsTitle}>
              Accessibility settings
            </Text>
            <Text style={styles.settingsDescription}>
              Personalise your experience
            </Text>
          </View>
          <Text style={styles.settingsArrow}>→</Text>
        </Pressable>

        <Text style={styles.footer}>
          BUILT TO MAKE THE WORLD MORE ACCESSIBLE
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: COLORS.background,
    fontSize: 29,
    fontWeight: '900',
  },
  brandText: {
    gap: 3,
  },
  brandName: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  tagline: {
    color: COLORS.muted,
    fontSize: 12,
  },
  welcomeSection: {
    marginTop: 42,
    marginBottom: 25,
  },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 12,
  },
  heading: {
    color: COLORS.white,
    fontSize: 34,
    lineHeight: 42,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
    maxWidth: 310,
  },
  cameraCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 23,
    minHeight: 235,
  },
  cameraIconContainer: {
    width: 57,
    height: 57,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 19,
  },
  cameraIcon: {
    color: COLORS.primary,
    fontSize: 36,
    fontWeight: '700',
  },
  cameraTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: '800',
  },
  cameraDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  cameraAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cameraActionText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  arrow: {
    color: COLORS.primary,
    fontSize: 25,
  },
  sectionHeader: {
    marginTop: 32,
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: '800',
  },
  sectionCaption: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },
  featureGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  featureCard: {
    flex: 1,
    minHeight: 145,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 19,
    padding: 16,
    justifyContent: 'center',
  },
  featureIcon: {
    color: COLORS.primary,
    fontSize: 29,
    marginBottom: 12,
  },
  featureTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  featureDescription: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 6,
  },
  settingsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginTop: 17,
    minHeight: 75,
  },
  settingsIcon: {
    color: COLORS.primary,
    fontSize: 25,
    marginRight: 14,
  },
  settingsText: {
    flex: 1,
  },
  settingsTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  settingsDescription: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },
  settingsArrow: {
    color: COLORS.primary,
    fontSize: 22,
  },
  footer: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 1.2,
    marginTop: 28,
  },
  pressed: {
    opacity: 0.7,
  },
});
