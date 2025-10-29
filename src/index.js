// bad style example for MR review

var TIME= new Date() // should use const and semicolon

function Sayhello ( name ){
    console.log( "HELLO "+ name + " !!! " ) // inconsistent spacing, uppercase function name, missing semicolon
}

Sayhello( "world" )
