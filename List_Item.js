const listContainerElement = document.querySelector('.container__list-container');

/**
 * @param {string} title - The name of the to-do
 */
export default class ListItem {
    constructor(title) {
        if (!new.target) {
            console.error("Use 'new' when creating a ListItem");
            return;
        };

        this._title = title;

        this._itemElement = document.createElement('div');
        this._checkboxElement = document.createElement('input');
        this._titleElement = document.createElement('p');
        this._deleteButtonElement = document.createElement('button');

        this.createElement();
    };

    createElement = () => {
        this._itemElement.classList.add('item', 'flex', 'a-center');
        // Checkbox
        this._checkboxElement.type = 'checkbox';
        this._checkboxElement.addEventListener('click', () => this.setComplete(this._checkboxElement.checked));
        this._itemElement.appendChild(this._checkboxElement);
        // title
        this._titleElement.textContent = this._title;
        this._itemElement.appendChild(this._titleElement);
        // delete button
        this._deleteButtonElement.textContent = 'Delete'
        this._deleteButtonElement.addEventListener('click', () => this.delete());
        this._itemElement.appendChild(this._deleteButtonElement);

        listContainerElement.appendChild(this._itemElement);
    };

    updateTitle = (title) => {
        this._titleElement.textContent = title;
    };

    setComplete = (bool) => {
        if (bool) {
            this._checkboxElement.checked = true;
            this._titleElement.style.textDecoration = 'line-through';
        } else {
            this._checkboxElement.checked = false;
            this._titleElement.style.textDecoration = 'none'; 
        }
    };

    delete = () => {
        // ! This might have an impact on performance before we dont actually delete this objects reference but IDK
        this._itemElement.remove();
    };
};