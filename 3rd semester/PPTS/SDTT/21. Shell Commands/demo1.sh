#!/bin/bash
add_nums(){
	echo $(( $1 + $2 ))
}
read -p "Enter number 1: " num1
read -p "Enter number 2: " num2 
result=$(add_nums $num1 $num2)
echo "The sum of $num1 and $num2 is $result"

