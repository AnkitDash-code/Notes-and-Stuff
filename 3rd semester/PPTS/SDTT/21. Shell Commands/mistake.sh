#!/bin/bash
greet(){
	#return "hello $1" #this is invalid
	echo "hello $1"
}
message=$(greet "anurag")
echo "$message"
