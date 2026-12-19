#!/bin/bash

# Recursive function to find sum of array elements
sum_array() {
    local arr=("$@")     # Take all arguments as an array
    local n=${#arr[@]}   # Length of array

    # Base condition
    if [ $n -eq 0 ]; then
        echo 0
        return
    fi

    # Get the last element
    local last_index=$((n - 1))
    local last=${arr[$last_index]}

    # Create a subarray excluding the last element
    local sub_arr=("${arr[@]:0:$last_index}")

    # Recursive call
    local sub_sum=$(sum_array "${sub_arr[@]}")

    # Return total sum
    echo $((sub_sum + last))
}


arr=(5 10 15 20)
echo "Array: ${arr[@]}"

result=$(sum_array "${arr[@]}")
echo "Sum of elements: $result"

