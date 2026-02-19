import React from 'react'

const LocalStorage = () => {
    // localStorage.clear()
    // sessionStorage.clear()

    // key-value pair
    localStorage.setItem('age', 18);
    // data remains saved in local storage even after removing the command now/refreshing site/restarting server

    const user = localStorage.getItem('user');

    localStorage.removeItem('user');

    const newuser = {
        username: 'Sarthak',
        age: 18,
        city: 'Bhopal'
    }

    // value is in object form, so need ot convert it to string format and pass in setItem
    localStorage.setItem('newuser', JSON.stringify(newuser));
    const usera = JSON.parse(localStorage.getItem('newuser'))
    console.log(usera);

    return (
        <div>
            Local Storage Example
        </div>
    )
}

export default LocalStorage
