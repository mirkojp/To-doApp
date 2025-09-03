import React from 'react';
import { View, Text, Pressable, TextInput } from 'react-native';
import { useStyles } from '../styles/useStyles';

interface Task {
    id: string;
    title: string;
    completed: boolean;
}

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onStartEditing: (id: string) => void;
    onUpdate: (id: string, newTitle: string) => void;
    isEditing: boolean;
}

const TaskItem: React.FC<TaskItemProps> = ({
    task,
    onToggle,
    onDelete,
    onStartEditing,
    onUpdate,
    isEditing,
}) => {
    const styles = useStyles();
    const [editText, setEditText] = React.useState<string>(task.title);

    const handleSubmit = () => {
        onUpdate(task.id, editText);
    };

    return (
        <View style={styles.taskContainer}>
            {isEditing ? (
                <TextInput
                    style={styles.taskInput}
                    value={editText}
                    onChangeText={setEditText}
                    onSubmitEditing={handleSubmit}
                    returnKeyType="done"
                    autoFocus
                />
            ) : (
                <Pressable
                    style={({ pressed }) => [styles.taskContent, pressed && { opacity: 0.7 }]}
                    onPress={() => onToggle(task.id)}
                >
                    <Text
                        style={[styles.taskText, task.completed && styles.taskTextCompleted]}
                    >
                        {task.title}
                    </Text>
                </Pressable>
            )}
            <View style={styles.buttonContainer}>
                {!isEditing && (
                    <Pressable
                        style={({ pressed }) => [
                            styles.actionButton,
                            styles.editButton,
                            pressed && { opacity: 0.7 },
                        ]}
                        onPress={() => onStartEditing(task.id)}
                    >
                        <Text style={styles.actionButtonText}>Edit</Text>
                    </Pressable>
                )}
                <Pressable
                    style={({ pressed }) => [
                        styles.actionButton,
                        styles.deleteButton,
                        pressed && { opacity: 0.7 },
                    ]}
                    onPress={() => onDelete(task.id)}
                >
                    <Text style={styles.actionButtonText}>Delete</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default TaskItem;