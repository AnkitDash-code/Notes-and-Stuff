#!/bin/bash
# ----------------------------------------------------------
# Project: To-Do List Manager
# Description:
#   Add, view, and delete tasks using shell functions.
# ----------------------------------------------------------

TODO_FILE="todo.txt"

# Function: show_tasks
show_tasks() {
    echo "------ TO-DO LIST ------"
    if [ -s "$TODO_FILE" ]; then
        nl -w2 -s'. ' "$TODO_FILE"
    else
        echo "No tasks found."
    fi
    echo "------------------------"
}

# Function: add_task
add_task() {
    read -p "Enter a new task: " task
    echo "$task" >> "$TODO_FILE"
    echo "Task added successfully!"
}

# Function: delete_task
delete_task() {
    show_tasks
    read -p "Enter task number to delete: " num
    sed -i "${num}d" "$TODO_FILE"
    echo "Task deleted!"
}

# Function: main
main() {
    while true; do
        echo "1. Show Tasks  2. Add Task  3. Delete Task  4. Exit"
        read -p "Choose an option: " choice

        case $choice in
            1) show_tasks ;;
            2) add_task ;;
            3) delete_task ;;
            4) echo "Goodbye!"; break ;;
            *) echo "Invalid choice!" ;;
        esac
    done
}

main
