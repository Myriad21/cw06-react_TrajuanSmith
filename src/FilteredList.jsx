import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value.trim().toLowerCase()
        });
    }

    onFilter = (eventKey) => {
        this.setState({
            type: eventKey
        });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

        const matchesType = this.state.type === "All"
            || item.type === this.state.type;

        return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);

        return (
            <div className="filter-list">
                <h2>Produce List</h2>

                <div className="filter-controls">
                    <input
                        type="text"
                        placeholder="Search produce..."
                        aria-label="Search produce"
                        onChange={this.onSearch}
                    />

                    <DropdownButton
                        id="produce-type"
                        title={this.state.type === "Vegetable"
                            ? "Vegetables"
                            : this.state.type}
                        onSelect={this.onFilter}
                    >
                        <MenuItem eventKey="All">All</MenuItem>
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                    </DropdownButton>
                </div>

                {filteredItems.length > 0 ? (
                    <List items={filteredItems} />
                ) : (
                    <p className="empty-message">
                        No matching produce found.
                    </p>
                )}
            </div>
        );
    }
}

export default FilteredList;