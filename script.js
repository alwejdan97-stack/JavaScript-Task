/*async function getAll() {
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com`);
    const data = await response.json();
    console.log("Got "+data.length);
    const list = document.getElementById("all-list");
    for(const all of data){
        const li= document.createElement("li");
        li.textContent = `${all.id} - ${all.title}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error: " , error);
        return [];
    }
}
getAll();*/

//posts (100 posts)
async function getAllPosts(){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    const data = await response.json();
    console.log("All Posts: ",data);
    const list = document.getElementById("post-list");
    for(const post of data){
        const li= document.createElement("li");
        li.textContent = `${post.id} - ${post.title}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAllPosts();

async function getPostById(id){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await response.json();
    console.log(`Posts ID ${id}: `, data);
    return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getPostById(1);

//comments (500 comments)
async function getAllComments(){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/comments`);
    const data = await response.json();
    console.log("All Comments: ",data);
    const list = document.getElementById("comment-list");
    for(const comment of data){
        const li= document.createElement("li");
        li.textContent = `${comment.id} - ${comment.name}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAllComments();

async function getCommentById(id){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/comments/${id}`);
    const data = await response.json();
    console.log(`Comment ID ${id}: `, data);
    return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getCommentById(1);

//albums (100 albums)
async function getAllAlbums(){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/albums`);
    const data = await response.json();
    console.log("All Albums: " , data);
    const list = document.getElementById("album-list");
    for(const album of data){
        const li= document.createElement("li");
        li.textContent = `${album.id} - ${album.title}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAllAlbums();

async function getAlbumById(id){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/albums/${id}`);
    const data = await response.json();
    console.log(`Album ID ${id}: `, data);
    return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAlbumById(1);

//photos (5000 photos)
async function getAllPhotos(){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/photos`);
    const data = await response.json();
    console.log("All Photos: " , data);
    const list = document.getElementById("photo-list");
    for(const photo of data){
        const li= document.createElement("li");
        li.textContent = `${photo.id} - ${photo.title}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAllPhotos();

async function getPhotoById(id){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`);
    const data = await response.json();
    console.log(`photo ID ${id}: `, data);
    return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getPhotoById(1);

//todos (200 todos)
async function getAllTodos(){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);
    const data = await response.json();
    console.log("All Todos: " , data);
    const list = document.getElementById("todo-list");
    for(const todo of data){
        const li= document.createElement("li");
        li.textContent = `${todo.id} - ${todo.title}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAllTodos();

async function getTodoById(id){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    const data = await response.json();
    console.log(`Todo ID ${id}: `, data);
    return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getTodoById(1);

//users (10 users)
async function getAllUsers(){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const data = await response.json();
    console.log("All Users: " , data);
    const list = document.getElementById("user-list");
    for(const user of data){
        const li= document.createElement("li");
        li.textContent = `${user.id} - ${user.name}`;
        list.appendChild(li);
    }
    //return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getAllUsers();

async function getUserById(id){
    try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const data = await response.json();
    console.log(`User ID ${id}: `, data);
    return data;
    } catch (error) {
        console.log("Error Fetching: " , error);
        return [];
    }
}
getUserById(1);