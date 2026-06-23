window.addEventListener("DOMContentLoaded",function(event){
    axios   
        .get("https://crudcrud.com/api/de3ebfe5771b49b5bf8cbd5b04be1957/orderFoodData")
        .then((result)=>{
            result.data.forEach(element => {
                displayUser(element);
            });
        })
        .catch((error)=>{
            console.log(error);
        });
})

function handleFormData(event){
    event.preventDefault();

    const orderData = {
        price : event.target.price.value,
        dish : event.target.dish.value,
        table:event.target.table.value,
    };

    axios
        .post("https://crudcrud.com/api/de3ebfe5771b49b5bf8cbd5b04be1957/orderFoodData" ,orderData)
        .then((result) =>  console.log(result))
        .catch((error) => console.log(error));

        //clearing input field
        document.getElementById('price').value = "";
        document.getElementById('dish').value = "";
        document.getElementById('table').value = "";
}

function displayUser(orderData){
    const userList = document.createElement('li');
    userList.appendChild(document.createTextNode(`${orderData.price} - ${orderData.dish} - ${orderData.table}`));


    //create delete button

    const deleteBtn = document.createElement('button');
    deleteBtn.appendChild(document.createTextNode('Delete'));
    userList.appendChild(deleteBtn);

    const userItem = document.getElementById('tab1');
    const userItem2 = document.getElementById('tab2');
    const userItem3 = document.getElementById('tab3');
    //  userItem1.appendChild(userList);
    // const val = orderData.table;
    // // console.log(val);
    // if(val === 'Table 1'){
    //     userItem1.appendChild(userList);
    // }
    // else if(val === 'Table 2'){
    //      userItem2.appendChild(userList);
    // } else if(val === 'Table 3'){
    //      userItem3.appendChild(userList);
    // }


    userItem.appendChild(userList);

    deleteBtn.addEventListener("click",function(event){
        axios
            .delete(`https://crudcrud.com/api/de3ebfe5771b49b5bf8cbd5b04be1957/orderFoodData/${orderData._id}`)
            .then(()=>{
                event.target.parentChild.reamove();
            })
            .catch((error)=>{
                console.log(error);
            });
    });

}