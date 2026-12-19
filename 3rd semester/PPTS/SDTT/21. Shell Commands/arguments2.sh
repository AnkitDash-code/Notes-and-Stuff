#!/bin/bash
if [ $# -eq 0 ]; then
	echo "please pass some arguments"
	exit 1
fi
funct(){
	echo "my first argument is $1"
	echo "my second argumment is $2"

}
funct "$1" "$2"

echo "no of argumments is $# "
echo "argguments are $@"

for arg in $@:
do
	echo "argument is $arg"
done
