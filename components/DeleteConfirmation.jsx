
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  ActivityIndicator
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";

const DeleteConfirmation = ({
  visible,
  onCancel,
  onConfirm,
}) => {

  const { loading } = useSelector((state)=>state.task);
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="trash-outline"
              size={28}
              color="#EF4444"
            />
          </View>

          <Text style={styles.title}>Delete Task?</Text>

          <Text style={styles.message}>
            Are you sure you want to delete this task?
            This action cannot be undone.
          </Text>

          <View style={styles.buttons}>
            <Pressable
              style={styles.cancelButton}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={onConfirm}
            >
              { loading ? <ActivityIndicator size='small' color='#fff' /> :(
                <Text style={styles.deleteText}>Delete</Text>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteConfirmation;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  container: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 10,
  },
  message: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 24,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  cancelButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    backgroundColor: "#F1EAFE",
    alignItems: "center",
  },
  deleteButton: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    backgroundColor: "#8B5CF6",
    alignItems: "center",
  },
  cancelText: {
    color: "#8B5CF6",
    fontWeight: "600",
  },
  deleteText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
