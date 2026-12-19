#!/bin/bash

add() {   #function for addition
    echo "scale=2; $1 + $2" | bc
}

subtract() { #function for subtraction
    echo "scale=2; $1 - $2" | bc
}

multiply() {  #function for multiplication
    echo "scale=2; $1 * $2" | bc
}

divide() {  #function for division
    if (( $(echo "$2 == 0" | bc -l) )); then
        echo "Error: Division by zero"
        return 1
    fi
    echo "scale=2; $1 / $2" | bc
}



