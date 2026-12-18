
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";

const TaskDetailsOverlay = ({
  visible,
  onClose,
  task,
}) => {

  const details = [
    {
      icon: "calendar-outline",
      label: "Date",
      value: task.date || "Not specified",
    },
    {
      icon: "time-outline",
      label: "Time",
      value: task.time || "Not specified",
    },
    {
      icon: "grid-outline",
      label: "Category",
      value: task.category || "Not specified",
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.heading}>Task Details</Text>
              <Text style={styles.subHeading}>
                Complete task information
              </Text>
            </View>

            <Pressable onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={22} color="#8B5CF6" />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>

            {/* Task Name */}
            <Text style={styles.label}>Task Name</Text>
            <Text style={styles.taskName}>
              {task.name || task.title || "Untitled Task"}
            </Text>

            {/* Description */}
            <Text style={styles.label}>Description</Text>
            <View style={styles.descriptionBox}>
              <Text style={styles.description}>
                {task.description || task.note || "No description available"}
              </Text>
            </View>

            {/* Date, Time, Category */}
            <Text style={styles.label}>Other Information</Text>

            {details.map((item, index) => (
              <View style={styles.detailRow} key={index}>
                <View style={styles.detailIcon}>
                  <Ionicons
                    name={item.icon}
                    size={19}
                    color="#8B5CF6"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.detailLabel}>{item.label}</Text>
                  <Text style={styles.detailValue}>{item.value}</Text>
                </View>
              </View>
            ))}

            {/* Completion Status */}
            <Text style={styles.label}>Task Status</Text>

            <View
              style={[
                styles.statusBox,
                {
                  backgroundColor: task.completed
                    ? "#DCFCE7"
                    : "#FEF3C7",
                },
              ]}
            >
              <Ionicons
                name={
                  task.completed
                    ? "checkmark-circle"
                    : "time-outline"
                }
                size={20}
                color={task.completed ? "#16A34A" : "#D97706"}
              />

              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: task.completed ? "#16A34A" : "#D97706",
                }}
              >
                {task.completed ? "Completed" : "Pending"}
              </Text>
            </View>

          </ScrollView>

          {/* Footer */}
          <Pressable style={styles.closeFullButton} onPress={onClose}>
            <Text style={styles.closeFullText}>Close</Text>
          </Pressable>

        </View>
      </View>
    </Modal>
  );
};

export default TaskDetailsOverlay;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    width: "100%",
    maxHeight: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  heading: {
    fontSize: 21,
    fontWeight: "700",
    color: "#222222",
  },
  subHeading: {
    fontSize: 12,
    color: "#999999",
    marginTop: 4,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F1EAFE",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8B5CF6",
    marginBottom: 9,
    marginTop: 15,
  },
  taskName: {
    fontSize: 19,
    fontWeight: "700",
    color: "#222222",
  },
  descriptionBox: {
    backgroundColor: "#F8F6FE",
    borderRadius: 12,
    padding: 14,
  },
  description: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 22,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1EAFE",
    gap: 12,
  },
  detailIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "#F1EAFE",
    alignItems: "center",
    justifyContent: "center",
  },
  detailLabel: {
    fontSize: 12,
    color: "#999999",
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginTop: 3,
  },
  statusBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 13,
    borderRadius: 12,
  },
  closeFullButton: {
    backgroundColor: "#8B5CF6",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  closeFullText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
