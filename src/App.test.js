import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Test 1: HelloWorld component
test('displays Hello World', () => {
    render(<App />);

    expect(screen.getByText('Hello World!')).toBeInTheDocument();
});

// Test 2: Initial counter value
test('counter starts at 5', () => {
    render(<App />);

    expect(screen.getByText('5')).toBeInTheDocument();
});

// Test 3: Counter increment
test('counter increments when clicked', () => {
    render(<App />);

    const button = screen.getByRole('button', {
        name: 'Increment'
    });

    fireEvent.click(button);

    expect(screen.getByText('6')).toBeInTheDocument();
});

// Test 4: Search functionality
test('search filters produce by name', () => {
    render(<App />);

    const search = screen.getByPlaceholderText('Search produce...');

    fireEvent.change(search, {
        target: { value: 'app' }
    });

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Banana')).not.toBeInTheDocument();
});

// Test 5: Case-insensitive search
test('search ignores capitalization and whitespace', () => {
    render(<App />);

    const search = screen.getByPlaceholderText('Search produce...');

    fireEvent.change(search, {
        target: { value: '  APP  ' }
    });

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Carrot')).not.toBeInTheDocument();
});

// Test 6: Category filtering
test('dropdown filters vegetables', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', {
        name: 'All'
    }));

    fireEvent.click(screen.getByText('Vegetables'));

    expect(screen.getByText('Carrot')).toBeInTheDocument();
    expect(screen.getByText('Broccoli')).toBeInTheDocument();
    expect(screen.getByText('Spinach')).toBeInTheDocument();
    expect(screen.queryByText('Apple')).not.toBeInTheDocument();
});

// Test 7: Combined filtering
test('search and category filters work together', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', {
        name: 'All'
    }));

    fireEvent.click(screen.getByText('Vegetables'));

    fireEvent.change(
        screen.getByPlaceholderText('Search produce...'),
        { target: { value: 'car' } }
    );

    expect(screen.getByText('Carrot')).toBeInTheDocument();
    expect(screen.queryByText('Broccoli')).not.toBeInTheDocument();
    expect(screen.queryByText('Apple')).not.toBeInTheDocument();
});

// Test 8: Empty results
test('displays a message when no produce matches', () => {
    render(<App />);

    fireEvent.change(
        screen.getByPlaceholderText('Search produce...'),
        { target: { value: 'xyz' } }
    );

    expect(
        screen.getByText('No matching produce found.')
    ).toBeInTheDocument();
});