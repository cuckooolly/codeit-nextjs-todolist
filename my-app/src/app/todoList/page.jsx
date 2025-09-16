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

    const toggleIsCompleted = async (todo)=> {
        try{
            await fetch(`http://localhost:4000/todos/${todo.id}`, {
                method: 'PATCH',
                body: JSON.stringify({isCompleted:!todo.isCompleted})
            });

            setTodos((prev) => {
                return prev.map(t => {
                    if (t.id === todo.id) {
                        return {
                            ...t,
                            isCompleted: !t.isCompleted,
                        };
                    } else {
                        return t;
                    }
                });
            });
        } catch (error) {
            console.error(error);
        }

    };

    const handleDelete = async (todoId) => {
        try{
            await fetch(`http://localhost:4000/todos/${todoId}`, {
                method: 'DELETE'
            });
            setTodos(prev => prev.filter(t => {
                return t.id !== todoId;
            }));

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <HEADER/>
            {todos.map((todo) => {
                return (
                    <div key={todo.id}>
                        {todo.title}
                        <button className="border p-2 rounded-md" onClick={() => toggleIsCompleted(todo)}>
                            {todo.isCompleted == true ? "완료취소" : "완료"}
                        </button>
                        <button className="border p-2 rounded-md" onClick={() => handleDelete(todo.id)}>
                            삭제
                        </button>
                    </div>
                );
            })}
        </>
    );
}