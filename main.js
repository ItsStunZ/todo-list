import ListItem from "./List_Item.js";

const searchInputElement = document.querySelector('#search-input');
const searchSubmitElement = document.querySelector('#search-submit');

searchSubmitElement.addEventListener('click', () => {
    // get input value
    const inputValue = searchInputElement.value;
    // create new list item
    const newItem = new ListItem(inputValue);
    // clear inputValue
    searchInputElement.value = '';
});