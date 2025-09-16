'use client';

import {useState} from "react";
import {useRouter} from "next/navigation";

export default function newTodoPage() {
    const router = useRouter();
    const [ title, setTitle ] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await fetch("http://localhost:4000/todos", {
                method: "POST",
                body: JSON.stringify({
                    title,
                    isCompleted: false,
                    createdAt: new Date(),
                })
            });

            alert("새로운 todolist가 생성되었습니다.");

            await router.push("todoList");

        } catch(error) {
            console.error(error);
        }
    }

    const handleChange = (e) => {
        setTitle(e.target.value);
    }



    return (
        <>
            <h1>새로운 TODO 추가</h1>
            <form onSubmit={handleSubmit}>
                <input className="border" value={title} onChange={handleChange}></input>
                <button type="submit" className="border">등록</button>
            </form>
            <p>Will be implemented...</p>
        </>
    );
}