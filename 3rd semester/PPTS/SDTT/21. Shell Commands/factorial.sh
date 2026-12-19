#!/bin/bash

factorial() {
    if [ $1 -le 1 ]; then
        echo 1
    else
        local temp=$(( $1 - 1 ))
        local result=$(factorial $temp)
        echo $(( $1 * result ))
    fi
}

read -p "Enter a number: " num
result=$(factorial $num)
echo "Factorial of $num is $result"

