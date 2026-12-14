import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'

import  { useState } from 'react'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import { Ionicons } from '@expo/vector-icons'
import { Checkbox } from 'expo-checkbox'
import Spacer from '../../components/Spacer'

const TaskCard = ({ complete=false, name, date='14th Dec',time, typeofWork }) => {
  const [checked, setChecked] = useState(false)
  return (
    <ThemedView style={styles.taskCard}>
      <Pressable onPress={()=>setChecked(!checked)}>
        <Checkbox  value={complete} size={20}  />
      </Pressable>
      <View style={styles.taskDetails}>
        <ThemedText style={styles.taskName}>
          {name}
        </ThemedText>

        <View style={styles.timeContainer}>
          <Ionicons name='calendar-outline' size={14} color="#A78BFA" />
          <ThemedText style={styles.taskTime}>
            {date}
          </ThemedText>
          <Ionicons name="time-outline" size={14} color="#A78BFA" />
          <ThemedText style={styles.taskTime}>
            {time}
          </ThemedText>
        </View>
      </View>

      <View style={styles.categoryBadge}>
        <ThemedText style={styles.categoryText}>
          {typeofWork}
        </ThemedText>
      </View>
    </ThemedView>
  );
};

const home = () => {
  const [isChecked, setIsChecked] = useState(false)

  const tasks = [
    { id: 1, name: "Task 1", time: "10:00 AM", typeofWork: "Personal", complete: true},
    { id: 2, name: "Task 2", time: "11:00 AM", typeofWork: "Personal", complete: true},
    { id: 3, name: "Task 3", time: "12:00 AM", typeofWork: "Personal", complete: true},
    { id: 4, name: "Task 4", time: "11:00 AM", typeofWork: "Personal", complete: true},
    { id: 5, name: "Task 5", time: "1:00 AM", typeofWork: "Personal", complete: true},
    { id: 6, name: "Task 6", time: "12:00 AM", typeofWork: "Personal", complete: true},
    { id: 7, name: "Task 7", time: "11:00 AM", typeofWork: "Personal", complete: true},
    { id: 8, name: "Task 8", time: "1:00 AM", typeofWork: "Personal", complete: true},
  ]
  return (
  <ThemedView style={{ flex: 1, paddingHorizontal: 18, paddingTop: 12 }}>
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.header}>

        {/* Greeting and Date */}
        <View style={styles.greetingSection}>
          <View style={styles.sunIcon}>
            <Ionicons
              name="sunny-outline"
              size={26}
              color="#8B5CF6"
            />
          </View>

          <View>
            <ThemedText style={styles.hellotext}>
              Hello, Akash!
            </ThemedText>

            <ThemedText style={styles.dateText}>
              Dec 13th, 2026
            </ThemedText>
          </View>
        </View>

        {/* Header Actions */}
        <View style={styles.actions}>
          <Pressable style={styles.iconButton}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#8B5CF6"
            />
          </Pressable>

          <Pressable style={styles.iconButton}>
            <Ionicons
              name="ellipsis-vertical"
              size={21}
              color="#64748B"
            />
          </Pressable>
        </View>

      </View>

    <ThemedView style={styles.searchContainer}>
      <Ionicons name="search-outline" size={21} color="#8B5CF6" />

      <TextInput
        placeholder="Search your tasks..."
        placeholderTextColor="#A78BFA"
        style={styles.searchInput}
      />
    </ThemedView>

    <ThemedView style={styles.tabContainer}>
      <Pressable style={styles.activeTab}>
        <ThemedText style={styles.activeText}>
          Today
        </ThemedText>
      </Pressable>

      <Pressable style={styles.inactiveTab}>
        <ThemedText style={styles.inactiveText}>
          Upcoming
        </ThemedText>
      </Pressable>
    </ThemedView>
    <Spacer/>
    {/*Tasks options*/}
    <ThemedView style={styles.taskHeader}>
        <View style={styles.taskHeaderLeft}>
          <View style={styles.menuIcon}>
            <Ionicons name="menu-outline" size={21} color="#8B5CF6" />
          </View>

          <ThemedText title style={styles.taskHeading}>
            My Tasks
          </ThemedText>
        </View>

        <Pressable style={styles.viewAllButton}>
          <ThemedText style={styles.viewAllText}>
            View All
          </ThemedText>
          <Ionicons name="chevron-forward" size={15} color="#8B5CF6" />
        </Pressable>
      </ThemedView>

    <Spacer/>

    {/*Tasks*/}
    {tasks.map((task) => (
      <TaskCard
        key={task.id}
        complete={task.complete}
        name={task.name}
        time={task.time}
        typeofWork={task.typeofWork}
      />
    ))}
    </ScrollView>
  </ThemedView>
);
}

export default home

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },

  greetingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  sunIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#F1EAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  hellotext: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
    lineHeight: 23,
  },

  dateText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 3,
    letterSpacing: 0.3,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#F1EAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#F1EAFE',
  borderRadius: 25,
  paddingHorizontal: 15,
  height: 52,
  marginTop: 20,
  gap: 10,
},

searchInput: {
  flex: 1,
  fontSize: 14,
  color: '#35204F',
  paddingVertical: 0,
},
tabContainer: {
  flexDirection: 'row',
  backgroundColor: '#F1EAFE',
  borderRadius: 14,
  padding: 5,
  marginTop: 20,
},

activeTab: {
  flex: 1,
  backgroundColor: '#8B5CF6',
  borderRadius: 11,
  paddingVertical: 11,
  alignItems: 'center',
},

inactiveTab: {
  flex: 1,
  paddingVertical: 11,
  alignItems: 'center',
},

activeText: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: '700',
},

inactiveText: {
  color: '#7C3AED',
  fontSize: 14,
  fontWeight: '600',
},
days:{

},
taskCard: {
  flexDirection: 'row',
  alignItems: 'center',
  padding: 14,
  borderRadius: 16,
  marginVertical: 6,
  borderWidth: 1,
  borderColor: '#cfbcec',
  gap: 12,
},

taskDetails: {
  flex: 1,
  gap: 6,
},

taskName: {
  fontSize: 15,
  fontWeight: '700',
},

timeContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 5,
},

taskTime: {
  fontSize: 12,
  color: '#49444b',
},

categoryBadge: {
  backgroundColor: '#F1EAFE',
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 8,
},

categoryText: {
  color: '#8B5CF6',
  fontSize: 11,
  fontWeight: '600',
},
taskHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 5,
  paddingVertical: 12,
},

taskHeaderLeft: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
},

menuIcon: {
  width: 36,
  height: 36,
  borderRadius: 11,
  backgroundColor: '#F1EAFE',
  justifyContent: 'center',
  alignItems: 'center',
},

taskHeading: {
  fontSize: 17,
  fontWeight: '700',
  letterSpacing: 0.3,
},

viewAllButton: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 3,
  padding: 7,
},

viewAllText: {
  color: '#8B5CF6',
  fontSize: 13,
  fontWeight: '700',
},
});
