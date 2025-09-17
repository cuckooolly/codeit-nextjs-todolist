'use client';

import React, {useEffect, useState} from "react";

export default function todoList(){
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        const getData = async () => {
            const res = await fetch("http://localhost:4000/todos");
            const data = await res.json();

            setTodos(data);
        }

        getData();
    },[]);

    const handleComplete = async (todo) => {
        // 1. DB 안의 데이터를 변경한다.
        await fetch(`http://localhost:4000/${todo.id}`, {
            method: "PATCH",
            body: JSON.stringify({isCompleted: !todo.isCompleted})
        });

        // 2. 배열의 데이터도 같이 변경한다.
        setTodos((prev) => {
           return prev.map(function (t) {
               if (t.id == todo.id) {
                   return {
                       ...t,
                       isCompleted: !t.isCompleted
                   }
               } else {
                   return t;
               }
           })
        });

    }

    const handleDelete = async (todoId) => {
        // 1. DB 안의 데이터를 삭제한다.
        await fetch(`http://localhost:4000/todos/${todoId}`, {
            method: "DELETE"
        });

        // 2. 배열의 데이터도 삭제한다.
        setTodos(function (prev) {
            prev.filter((t) => {
                return t.id !== todoId;
            });
        });
    }

    return (
        <>
            {todos && todos.map((todo) => {return(
                <div key={todo.id}>
                    {todo.title}
                    <button className='border' onSubmit={() =>handleComplete(todo)}>
                        {todo.isCompleted == true ? '완료 취소' : '완료'}
                    </button>
                    <button className='border' onClick={()=>handleDelete(todo.id)}>삭제</button>
                </div>
            )})}
        </>
    );
}