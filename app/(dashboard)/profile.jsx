import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import * as SecureStore from 'expo-secure-store'

import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Spacer from '../../components/Spacer';
import { toggleTheme } from '../../redux/slices/generalSlices';
import { userLogout } from '../../redux/actions/authAction';

const Profile = () => {
  const { themeColor } = useSelector((state) => state.general);
  const dispatch = useDispatch();
  
  const handlLogout =async()=>{
    console.log('clicked')
     const refreshToken = await SecureStore.getItemAsync("refreshToken");
     if (!refreshToken) return;
     dispatch(userLogout({refreshToken}))
  }

  // Theme colors
  const palettes = {
    light: {
      background: '#F8FAFC',
      card: '#FFFFFF',
      text: '#334155',
      title: '#0F172A',
      primary: '#2563EB',
      primaryLight: '#DBEAFE',
      border: '#E2E8F0',
      muted: '#94A3B8',
      iconBg: '#F1F5F9',
      logoutBg: '#FEE2E2',
      logout: '#DC2626',
    },

    dark: {
      background: '#0B1829',
      card: '#172554',
      text: '#CBD5E1',
      title: '#F8FAFC',
      primary: '#14B8A6',
      primaryLight: '#153D43',
      border: '#334155',
      muted: '#94A3B8',
      iconBg: '#1E293B',
      logoutBg: '#42252C',
      logout: '#F87171',
    },

    purple: {
      background: '#F8F5FF',
      card: '#FFFFFF',
      text: '#5B526B',
      title: '#35204F',
      primary: '#8B5CF6',
      primaryLight: '#F1EAFE',
      border: '#E5D9F7',
      muted: '#A78BFA',
      iconBg: '#F1EAFE',
      logoutBg: '#FCE7F3',
      logout: '#DB2777',
    },
  };

  const theme = palettes[themeColor] || palettes.light;

  const handleTheme = (color) => {
    dispatch(toggleTheme(color));
  };

  const stats = [
    {
      title: 'Completed',
      count: '24',
      icon: 'checkmark-circle',
      color: '#16A34A',
      bg: '#DCFCE7',
    },
    {
      title: 'Pending',
      count: '08',
      icon: 'time',
      color: '#D97706',
      bg: '#FEF3C7',
    },
    {
      title: 'Overdue',
      count: '05',
      icon: 'alert-circle',
      color: '#DC2626',
      bg: '#FEE2E2',
    },
  ];

  const settings = [
    { title: 'Personal Information', icon: 'person-outline' },
    { title: 'Notifications', icon: 'notifications-outline' },
    { title: 'Privacy & Security', icon: 'lock-closed-outline' },
    { title: 'Help & Support', icon: 'help-circle-outline' },
  ];

  const themeOptions = [
    {
      name: 'Light',
      value: 'light',
      background: '#F8FAFC',
      line: '#2563EB',
      secondary: '#CBD5E1',
    },
    {
      name: 'Dark',
      value: 'dark',
      background: '#0B1829',
      line: '#14B8A6',
      secondary: '#475569',
    },
    {
      name: 'Purple',
      value: 'purple',
      background: '#F8F5FF',
      line: '#8B5CF6',
      secondary: '#C4B5FD',
    },
  ];

 

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <ThemedText
            title
            style={[styles.heading, { color: theme.title }]}
          >
            My Profile
          </ThemedText>

          <Pressable style={[styles.headerButton, { backgroundColor: theme.card }]}>
            <Ionicons
              name="ellipsis-horizontal"
              size={22}
              color={theme.text}
            />
          </Pressable>
        </View>

        {/* Profile */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
              <Ionicons name="person" size={48} color="#FFFFFF" />
            </View>

            <Pressable
              style={[
                styles.cameraButton,
                {
                  backgroundColor: theme.title,
                  borderColor: theme.background,
                },
              ]}
            >
              <Ionicons name="camera" size={17} color="#FFFFFF" />
            </Pressable>
          </View>

          <Spacer height={12} />

          <View style={styles.nameRow}>
            <ThemedText
              title
              style={[styles.name, { color: theme.title }]}
            >
              Akash Kumar
            </ThemedText>

            <Pressable>
              <Ionicons
                name="create-outline"
                size={19}
                color={theme.primary}
              />
            </Pressable>
          </View>

          <ThemedText style={[styles.email, { color: theme.muted }]}>
            akash91109@gmail.com
          </ThemedText>
        </View>

        {/* Productivity */}
        <View style={styles.section}>
          <ThemedText
            title
            style={[styles.sectionTitle, { color: theme.title }]}
          >
            Your Productivity
          </ThemedText>

          <View style={styles.statsContainer}>
            {stats.map((item) => (
              <View
                key={item.title}
                style={[
                  styles.statCard,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View style={[styles.statIcon, { backgroundColor: item.bg }]}>
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={item.color}
                  />
                </View>

                <ThemedText
                  title
                  style={[styles.statCount, { color: theme.title }]}
                >
                  {item.count}
                </ThemedText>

                <ThemedText
                  style={[styles.statTitle, { color: theme.muted }]}
                >
                  {item.title}
                </ThemedText>
              </View>
            ))}
          </View>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <ThemedText
            title
            style={[styles.sectionTitle, { color: theme.title }]}
          >
            Appearance
          </ThemedText>

          <View
            style={[
              styles.appearanceCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.appearanceHeading}>
              <Ionicons
                name="color-palette-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                title
                style={[styles.appearanceText, { color: theme.title }]}
              >
                Choose Theme
              </ThemedText>
            </View>

            <View style={styles.themeOptions}>
              {themeOptions.map((item) => {
                const selected = themeColor === item.value;

                return (
                  <Pressable
                    key={item.value}
                    onPress={() => handleTheme(item.value)}
                    style={[
                      styles.themeOption,
                      selected && {
                        borderColor: theme.primary,
                        backgroundColor: theme.primaryLight,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.themePreview,
                        {
                          backgroundColor: item.background,
                          borderColor: item.line,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.themeLine,
                          { backgroundColor: item.line },
                        ]}
                      />
                      <View
                        style={[
                          styles.themeLine,
                          { backgroundColor: item.secondary },
                        ]}
                      />
                    </View>

                    <ThemedText
                      style={[
                        styles.themeLabel,
                        {
                          color: selected ? theme.primary : theme.text,
                          fontWeight: selected ? '700' : '500',
                        },
                      ]}
                    >
                      {item.name}
                    </ThemedText>

                    {selected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={theme.primary}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <ThemedText
            title
            style={[styles.sectionTitle, { color: theme.title }]}
          >
            Settings
          </ThemedText>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            {settings.map((item, index) => (
              <Pressable
                key={item.title}
                style={[
                  styles.settingItem,
                  index !== settings.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: theme.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.settingIcon,
                    { backgroundColor: theme.iconBg },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={21}
                    color={theme.primary}
                  />
                </View>

                <ThemedText
                  style={[styles.settingText, { color: theme.text }]}
                >
                  {item.title}
                </ThemedText>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={theme.muted}
                />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Logout */}
        <Pressable
          onPress={handlLogout}
          style={[
            styles.logoutButton,
            { backgroundColor: theme.logoutBg },
          ]}
        >
          <Ionicons
            name="log-out-outline"
            size={21}
            color={theme.logout}
          />

          <ThemedText
            style={[styles.logoutText, { color: theme.logout }]}
          >
            Logout
          </ThemedText>
        </Pressable>

        <Spacer height={30} />

      </ScrollView>
    </ThemedView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  heading: {
    fontSize: 24,
    fontWeight: '800',
  },

  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },

  avatarWrapper: {
    position: 'relative',
  },

  avatar: {
    width: 115,
    height: 115,
    borderRadius: 58,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraButton: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  name: {
    fontSize: 21,
    fontWeight: '800',
  },

  email: {
    fontSize: 13,
    marginTop: 5,
  },

  section: {
    paddingHorizontal: 18,
    marginTop: 22,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 13,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  statCard: {
    flex: 1,
    minHeight: 125,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },

  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  statCount: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 8,
  },

  statTitle: {
    fontSize: 11,
    marginTop: 3,
  },

  appearanceCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 15,
  },

  appearanceHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 17,
  },

  appearanceText: {
    fontSize: 14,
    fontWeight: '700',
  },

  themeOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 7,
  },

  themeOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  themePreview: {
    width: 65,
    height: 48,
    borderRadius: 9,
    borderWidth: 1,
    padding: 9,
    justifyContent: 'center',
    gap: 6,
  },

  themeLine: {
    height: 6,
    width: '75%',
    borderRadius: 5,
  },

  themeLabel: {
    fontSize: 12,
  },

  settingsCard: {
    borderRadius: 16,
    paddingHorizontal: 14,
    borderWidth: 1,
  },

  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    gap: 12,
  },

  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  settingText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },

  logoutButton: {
    marginHorizontal: 18,
    marginTop: 25,
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  logoutText: {
    fontWeight: '700',
  },
});
