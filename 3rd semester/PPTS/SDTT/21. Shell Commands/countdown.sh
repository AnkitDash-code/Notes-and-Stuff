#!/bin/bash

countdown(){
#	if [ $1 -le 0 ]; then
	#	echo "0"
	#else
		echo "$1"
		countdown $(( $1 - 1 ))
#	fi
}

countdown 10
