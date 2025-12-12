#!/usr/bin/env python3
"""
Simple Hello World Python script
"""

def greet(name="World"):
    """Greet someone by name"""
    return f"Hello, {name}!"

def main():
    """Main function"""
    print(greet())
    print(greet("Python"))

if __name__ == "__main__":
    main()
