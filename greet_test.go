package main

import (
	"testing"
)

func TestGreet(t* testing.T) {
	service := GreetService{}

	got := "Foo"
	want := service.Greet(got)
	
	if want != "Hello Foo!" {
		t.Errorf(`Greet(%q) = %q, want %q`, got, want, "Hello Foo!")
	}
}