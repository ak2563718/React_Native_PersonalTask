
import { useReducer, useState } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedInput from '../../components/ThemedInput';
import Spacer from '../../components/Spacer';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../../redux/actions/taskAction';
import { useRouter } from 'expo-router'

const AddTask = () => {
  const [taskTitle, setTaskTitle] = useState('');
  const router = useRouter()

  const [date, setDate] = useState(new Date());
  const [showDate, setShowDate] = useState(false);

  const [time, setTime] = useState(new Date());
  const [showTime, setShowTime] = useState(false);
  const [note, setNote] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('personal');

  const categories = [
  { id: 'work', name: 'Work', icon: 'briefcase-outline', color: '#4F46E5', bg: '#EEF2FF' },
  { id: 'study', name: 'Study', icon: 'book-outline', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'personal', name: 'Personal', icon: 'home-outline', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'health', name: 'Health', icon: 'heart-outline', color: '#D97706', bg: '#FEF3C7' },
  { id: 'shopping', name: 'Shopping', icon: 'bag-outline', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'other', name: 'Other', icon: 'grid-outline', color: '#0284C7', bg: '#E0F2FE' },
];

  const formatDate = (value) => {
    return value.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (value) => {
    return value.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12:true,
    });
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDate(false);

    if (event.type === 'set' && selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleTimeChange = (event, selectedTime) => {
    setShowTime(false);

    if (event.type === 'set' && selectedTime) {
      setTime(selectedTime);
    }
  };

  const dispatch = useDispatch();
  const { loading } = useSelector((state)=>state.task)
  
  const handleAddTask = async() => {
    if (!taskTitle.trim()) {
      console.log('Please enter a task title');
      return;
    }
    const form = {
      name: taskTitle.trim(),
      date:formatDate(date),
      time: formatTime(time),
      description:note,
      category:selectedCategory,
    };
    try {
       const res = await dispatch(addTask(form)).unwrap();
       router.replace('/home')
    } catch (error) {
       console.log(error)
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Spacer height={30} />

        {/* Header */}
        <View style={styles.header}>
          <ThemedText title style={styles.heading}>
            Add New Task
          </ThemedText>

          <ThemedText style={styles.subtitle}>
            Create a task and stay organized.
          </ThemedText>
        </View>

        <Spacer height={25} />

        {/* Task Form */}
        <View style={styles.form}>

          {/* Task Title */}
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>
              Task Title
            </ThemedText>

            <ThemedInput
              placeholder="Enter your task title..."
              value={taskTitle}
              onChangeText={setTaskTitle}
              style={styles.input}
            />
          </View>

          {/* Date and Time */}
          <View style={styles.dateTimeRow}>

            {/* Date */}
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <ThemedText style={styles.label}>
                Date
              </ThemedText>

              <Pressable
                style={styles.dateInput}
                onPress={() => setShowDate(true)}
              >
                <Ionicons
                  name="calendar-outline"
                  size={19}
                  color="#8B5CF6"
                />

                <ThemedText style={styles.dateText}>
                  {formatDate(date)}
                </ThemedText>
              </Pressable>
            </View>

            {/* Time */}
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <ThemedText style={styles.label}>
                Time
              </ThemedText>

              <Pressable
                style={styles.dateInput}
                onPress={() => setShowTime(true)}
              >
                <Ionicons
                  name="time-outline"
                  size={19}
                  color="#8B5CF6"
                />

                <ThemedText style={styles.dateText}>
                  {formatTime(time)}
                </ThemedText>
              </Pressable>
            </View>

          </View>

         
         {/* Notes */}
        <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>
                Notes
            </ThemedText>

            <ThemedInput
                placeholder="Add some details about your task..."
                multiline
                value={note}
                onChangeText={setNote}
                numberOfLines={4}
                textAlignVertical="top"
                style={styles.notesInput}
            />
        </View>

        <View style={styles.inputGroup}>
      <ThemedText style={styles.label}>Category</ThemedText>

      <View style={styles.categoryGrid}>
        {categories.map((item) => {
          const selected = selectedCategory === item.id;

          return (
            <Pressable
              key={item.id}
              onPress={() => setSelectedCategory(item.id)}
              style={[
                styles.categoryCard,
                {
                  backgroundColor: item.bg,
                  borderColor: selected ? item.color : 'transparent',
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={23}
                color={item.color}
              />

              <ThemedText style={{ color: item.color, fontWeight: '600' }}>
                {item.name}
              </ThemedText>

              {selected && (
                <Ionicons
                  name="checkmark-circle"
                  size={17}
                  color={item.color}
                  style={styles.categoryCheck}
                />
              )}
            </Pressable>
          );
        })}
      </View>
    </View>

              {/* Add Task Button */}
              <Pressable
                style={styles.addButton}
                onPress={handleAddTask}
              >
                {!loading ?
                (
                  <>
                  <Ionicons
                  name="add-circle-outline"
                  size={21}
                  color="#FFFFFF"
                />

                <ThemedText style={styles.buttonText}>
                  Add Task
                </ThemedText>
                </>
                ):(
                  <ActivityIndicator size='small' color='#fff' />
                )}
              </Pressable>

            </View>

            <Spacer height={30} />
          </ScrollView>

          {/* Date Picker */}
          {showDate && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              minimumDate={new Date()}
              onChange={handleDateChange}
            />
          )}

          {/* Time Picker */}
          {showTime && (
            <DateTimePicker
              value={time}
              mode="time"
              display="default"
              onChange={handleTimeChange}
            />
          )}

        </ThemedView>
  );
};

export default AddTask;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 15,
  },

  header: {
    gap: 7,
  },

  heading: {
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    letterSpacing: 0.2,
  },

  form: {
    marginTop: 10,
    gap: 22,
  },

  inputGroup: {
    gap: 9,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E5D9F7',
    borderRadius: 13,
    paddingHorizontal: 14,
    backgroundColor: '#F8F5FF',
    fontSize: 14,
  },

  dateTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },

  dateInput: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E5D9F7',
    borderRadius: 13,
    backgroundColor: '#F8F5FF',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  dateText: {
    fontSize: 13,
    color: '#5B526B',
  },

  addButton: {
    height: 52,
    borderRadius: 13,
    backgroundColor: '#8B5CF6',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    marginTop: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  notesInput: {
  minHeight: 110,
  borderWidth: 1,
  borderColor: '#E5D9F7',
  borderRadius: 13,
  padding: 14,
  backgroundColor: '#F8F5FF',
  fontSize: 14,
  textAlignVertical: 'top',
},
categoryGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 12,
},

categoryCard: {
  width: '30%',
  minHeight: 85,
  borderWidth: 1.5,
  borderRadius: 13,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 7,
  position: 'relative',
},

categoryCheck: {
  position: 'absolute',
  top: 5,
  right: 5,
},
});
