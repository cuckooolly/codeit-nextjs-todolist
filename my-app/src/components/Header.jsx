import Link from "next/link";

export default function HEADER() {
    return (
      <>
          <header>
              <div className="flex justify-between">
                  <Link href="/">HOME</Link>
                  <nav className="p-2">
                      <Link href="todoList">TODO_LIST</Link>
                      <Link href="newTodo">NEW_TODO</Link>
                  </nav>
              </div>
          </header>
      </>
    );
}