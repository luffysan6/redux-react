
import { useSelector } from 'react-redux';

const Todo = () => {
    const data = useSelector((state) => state.todo.value);

    function showdata(){
        console.log(data);}
  return (
    <div>
        <button onClick={showdata}>show data</button>
    </div>
  )
}

export default Todo