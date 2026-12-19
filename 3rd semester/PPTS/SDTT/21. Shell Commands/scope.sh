#!/bin/bash
name="gautam"
my_funct(){
	local name="ankit"
	echo "inside the function name is $name"
}
my_funct
echo "outside the function name is $name"
