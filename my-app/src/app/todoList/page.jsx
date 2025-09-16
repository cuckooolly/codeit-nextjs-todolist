'use client';

import {useEffect, useState} from "react";
import HEADER from "@/components/header";

export default function todoListPage() {
    const [ todos, setTodos ] = useState([]);

    useEffect( () => {
        async function fetchData() {
            try{
                const res = await fetch('http://localhost:4000/todos');
                const data = await res.json();

                setTodos(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchData();
    }, []);

    const toggleIsCompleted(todo) = async ()=> {
        await fetch('http://localhost:4000/todos', {
            method: 'POST',
            body: JSON.stringify({isCompleted:!todo.isCompleted})
        });
    };

    return (
        <>
            <HEADER/>
            {todos.map((todo) =>
                <div key={todo.id}>{todo.title}</div>
            )}
            {todos.map((todo) =>
                <button className="border-2" onClick={toggleIsCompleted}>{todo.isCompleted == true ? "완료" : "미완료"}</button>
            )}

            <p>Other components will be implemented... </p>
        </>
    );
}