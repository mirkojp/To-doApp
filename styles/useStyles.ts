import { StyleSheet } from 'react-native';

export const useStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F5F6F5',
      padding: 16,
    },
    header: {
      fontSize: 28,
      fontWeight: 'bold',
      textAlign: 'center',
      marginVertical: 16,
      color: '#1C2526',
    },
    inputContainer: {
      flexDirection: 'row',
      marginBottom: 16,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: '#B0BEC5',
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      backgroundColor: '#FFFFFF',
    },
    addButton: {
      backgroundColor: '#2196F3',
      borderRadius: 8,
      padding: 12,
      marginLeft: 8,
      justifyContent: 'center',
    },
    addButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
    filterContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 12,
      marginBottom: 16,
    },
    filterButton: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
      backgroundColor: '#E8ECEF',
    },
    filterButtonActive: {
      backgroundColor: '#2196F3',
    },
    filterButtonText: {
      fontSize: 14,
      color: '#1C2526',
    },
    filterButtonTextActive: {
      color: '#FFFFFF',
    },
    summary: {
      fontSize: 16,
      color: '#1C2526',
      textAlign: 'center',
      marginBottom: 16,
    },
    list: {
      flex: 1,
    },
    taskContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      padding: 16,
      marginBottom: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 3,
    },
    taskContent: {
      flex: 1,
      paddingVertical: 4,
    },
    taskText: {
      fontSize: 16,
      color: '#1C2526',
    },
    taskTextCompleted: {
      textDecorationLine: 'line-through',
      color: '#78909C',
    },
    taskInput: {
      flex: 1,
      fontSize: 16,
      borderWidth: 1,
      borderColor: '#B0BEC5',
      borderRadius: 4,
      padding: 8,
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: 8,
    },
    actionButton: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 6,
    },
    editButton: {
      backgroundColor: '#4CAF50',
    },
    deleteButton: {
      backgroundColor: '#F44336',
    },
    actionButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
    },
    emptyText: {
      fontSize: 16,
      color: '#78909C',
      textAlign: 'center',
      marginTop: 32,
    },
  });