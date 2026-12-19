#!/bin/bash

reverse_string() {
	local str="$1"
	# Base condition: if string length is 0,return empty
	if [ -z "$str" ]; then
	echo ""
	return
	fi
	# Get substring excluding the first character
	local rest="${str:1}"
	# Recursive call on substring
	local reversed_rest=$(reverse_string "$rest")
	# Append the first character at the end
	echo "${reversed_rest}${str:0:1}"
}
read -p "Enter a string: " input
result=$(reverse_string "$input")
echo "Reversed string: $result"
