#!/bin/bash
source ./operators.sh

echo "Simple Calculator"
echo "Enter two numbers:"
read num1 num2

echo "Choose operation: + - * /"
read op

case $op in
  +) result=$(add $num1 $num2) ;;
  -) result=$(subtract $num1 $num2) ;;
  \*) result=$(multiply $num1 $num2) ;;
  /) result=$(divide $num1 $num2) ;;
  *) echo "Invalid operation"; exit 1 ;;
esac

echo "Result: $result"

