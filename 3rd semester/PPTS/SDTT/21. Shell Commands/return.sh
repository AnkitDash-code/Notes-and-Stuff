#!/bin/bash

my_funct(){
	echo "inside the function"
	return 5
}
my_funct
echo "the exit status is $?"
