#!/bin/bash
name="thomas"
myfunc(){
local name="John"
echo "Inside name is $name"
}

myfunc

echo "Outside name is $name"
